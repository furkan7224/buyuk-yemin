/* KRİZ MASASI · couche française */
(function(){
TALE_FR.kriz={
meta:{ti:'Cellule de crise',genre:'Politique · Thriller',sub:'Neuf civils sont morts. Tout le monde veut se venger. Et si c\'était le mauvais ennemi ?',
 pitch:'À minuit, une ville frontalière a été frappée. Le drone est de fabrication vaskarienne, la vidéo circule, la population est dans la rue et l\'armée attend ton ordre. Mais les traces dans l\'épave disent autre chose, et le président de Vaskar t\'envoie un message secret : « Ce n\'est pas moi. » Soixante-douze heures. Tu vas soit déclencher une guerre, soit l\'empêcher.',
 chapters:[{ti:'03 h 12',sub:'Valvert est frappée'},{ti:'Preuves',sub:'Les traces dans l\'épave'},{ti:'Le marché',sub:'L\'offre de Kessel'},{ti:'Le coup d\'État',sub:'La capitale brûle'},{ti:'Le matin',sub:'La décision à la tribune'}],
 statDefs:[['halk','Opinion','var(--acc)'],['diplomasi','Diplomatie','var(--blue)'],['hazirlik','Préparation','var(--green)']]},
medal:'Ordre d\'État de la gestion de crise',
end:{baris:'Architecte de la paix',soguk:'Paix froide',savas:'Guerre',zafer:'Victoire sanglante',dusus:'La chute'},
scenes:{
r1:{ti:'03 h 12',b:`Le téléphone te réveille. Il est 3 h 12.

— Monsieur le Président, ils ont frappé Valvert.

Vingt minutes plus tard, tu es en Cellule de crise. Sur les écrans, un marché en flammes. Un drone a tiré un missile sur la ville frontalière de Valvert. Neuf civils tués. Dont trois enfants.

Quatre personnes autour de la table :

Le *général Tuna Kara*, chef d'état-major, le poing sur la table :

— Le drone est vaskarien. Nous savons de quelle base il a décollé. Je peux la rayer de la carte en deux heures.

*Aylin Er*, ministre des Affaires étrangères :

— Si nous frappons sans preuves, c'est nous qui déclenchons la guerre.

*Kerem Aksoy*, chef du renseignement, regarde ses notes en silence. *Deniz Yalın*, directrice de la communication, montre son téléphone : l'attaque est le premier sujet des réseaux sociaux depuis des heures.

Tout le monde te regarde.`,
 ch:['Donne ton feu vert à Tuna : qu\'il frappe la base de drones.','Mets l\'armée en alerte, sans ouvrir le feu.','Appelle le président vaskarien Kessel sur la ligne d\'urgence.']},
r2:{ti:'La vidéo',b:(st,fl)=>`${fl.strike1?'À 5 h 40, nos missiles frappent la base de drones. La télévision d\'État de Vaskar montre les hangars en feu et hurle à « l\'attaque lâche ».\n\n':fl.called?'Kessel décroche à la première sonnerie. Sa voix est fatiguée. « Ce n\'est pas nous », dit-il. « Je le jure. » Puis la ligne coupe.\n\n':''}7 h. Deniz lance une vidéo. Des soldats en uniforme vaskarien regardent brûler Valvert, rient et lèvent leur verre. Elle a déjà été vue quarante millions de fois.

— La population est dans la rue, monsieur. Elle se rassemble devant le parlement. Elle veut vengeance.

Deniz baisse la voix :

— Mais il y a quelque chose. Notre équipe technique pense que la vidéo pourrait être truquée. Les ombres ne collent pas. Ils n'en sont pas encore sûrs.

Dans une heure, tu t'adresses à la nation.`,
 ch:['Sois ferme : « Ils devront rendre des comptes. »','Sois calme : « L\'enquête se poursuit, personne ne se précipitera. »','Annonce que la vidéo pourrait être fausse.']},
r3:{ti:'L\'épave',b:(st,fl)=>`${fl.fakeFail?'Ta déclaration se retourne contre toi. L\'opposition dit : « Le Président défend l\'ennemi. » Tu perds dix points dans les sondages.\n\n':fl.fakeOk?'L\'équipe technique trouve et publie la preuve le jour même : les uniformes de la vidéo ont été changés il y a trois ans. L\'opinion se divise, mais la colère retombe d\'un cran.\n\n':''}L'après-midi, Kerem pose sur la table les premières photos de l'épave du drone.

— Kestrel-7. Oui, l'armée de Vaskar l'utilise. Mais regardez : les numéros de série ont été limés. Personne ne s'embête avec ça lors d'une opération officielle. Et ce modèle n'équipe qu'une seule unité : *la 3e Armée du général Morav.*

— Qui est Morav ? demande Aylin.

— Le principal rival de Kessel. Les rumeurs de coup d'État courent depuis un an. Et c'est le seul général vaskarien qui veut la guerre.`,
 ch:['Kerem, envoie l\'épave au labo. Je veux chaque vis.','Apporte-moi tout ce que tu as sur Morav.','Partage immédiatement l\'information avec nos alliés.']},
r4:{ti:'La frontière',b:(st,fl)=>`La deuxième nuit. La voix de Tuna n'a jamais été aussi tendue :

— Les chars vaskariens font mouvement vers la frontière. Soixante chars, deux brigades mécanisées. ${fl.strike1?'Ils prennent notre frappe sur la base comme prétexte ; ils disent que « nous avons attaqué les premiers ».':'Ils affirment que nous préparions une attaque.'}

Kerem intervient :

— Devinez quelles unités. *La 3e Armée.* Les troupes de Morav. Elles agissent peut-être sans l'ordre de Kessel.

Tuna frappe la table :

— Quels que soient leurs ordres, ces chars sont à notre frontière !`,
 ch:['Envoie deux divisions à la frontière. Montre ta force.','Recule tes troupes de dix kilomètres. Une zone tampon.','Convoque une réunion d\'urgence du Conseil de sécurité de l\'ONU.']},
r5:{ti:'Ligne privée',b:(st,fl)=>`4 h 50. Tu n'as pas dormi. Tu es seul en Cellule de crise ; sur les écrans, les images thermiques des chars à la frontière.

La porte s'ouvre. Kerem, une feuille à la main, essoufflé :

— Monsieur. Un message du président vaskarien Kessel, sur son canal privé. Pour vous seul.

Tu prends la feuille :

*« Je n'ai pas envoyé ce drone. Les chars à la frontière n'y sont pas allés sur mon ordre. Je ne contrôle plus ma propre armée. Morav veut une guerre, car une guerre le portera au pouvoir. Dans quarante-huit heures, il y aura un coup d'État ou une guerre. Peut-être les deux. Aidez-moi. — I.K. »*

Kerem murmure :

— Ce pourrait aussi être un piège, monsieur.`,
 ch:['Continuer']},
s1:{ti:'Confiance',b:`Le matin, tu lis le message de Kessel en Cellule de crise. La salle se tait.

Tuna parle le premier :

— C'est une manœuvre dilatoire. Ils veulent nous faire attendre pendant qu'ils préparent l'attaque.

Aylin secoue la tête :

— Ou il demande vraiment de l'aide. Je connais Kessel. Il ne veut pas la guerre.

Deniz regarde son téléphone :

— Si on fait fuiter ce message, l'opinion verra que Vaskar est divisé. Mais on grille Kessel.`,
 ch:['Qu\'Aylin rencontre secrètement l\'émissaire de Kessel dans un pays neutre.','Je ne croirai personne sans preuves.','Fais fuiter le message à la presse.']},
s2:{ti:'Le laboratoire',b:(st,fl)=>`${fl.secretTalk?'Aylin rentre le soir : « Kessel est sérieux. Il veut l\'emplacement du centre de commandement de Morav. En échange, il dit qu\'il fera arrêter Morav. »\n\n':fl.leaked?'Le message fait la une dans le monde entier. À Vaskar, Kessel est déclaré « traître à la solde de l\'ennemi ». Tu as renforcé la main de Morav.\n\n':''}L'équipe de Kerem a travaillé toute la nuit.

${fl.debris?'— Les résidus de carburant de l\'épave correspondent exactement au dépôt de la base de Morav à Plaine Noire. Notre équipe a trouvé un itinéraire dans l\'ordinateur de vol : décollage de Plaine Noire, ligne droite jusqu\'à Valvert. C\'est l\'œuvre de Morav.':fl.morav?'— Le mois dernier, Morav a reçu un gros paiement d\'une société d\'armement étrangère. Et la moitié des comptes qui ont diffusé la vidéo en premier sont liés à son unité de propagande. Ils ont été créés deux jours avant l\'attaque de Valvert.':'— Nous n\'avons rien de certain, monsieur. Seulement un fort soupçon.'}

Tuna écoute en silence. Puis :

— Si c'est Morav, personne ne s'opposera à ce qu'on frappe Morav.`,
 ch:['Révèle les preuves au monde.','Remets secrètement les preuves à Kessel.','Fais préparer une frappe ciblée contre le centre de commandement de Morav.']},
s3:{ti:'Le parlement',b:(st,fl)=>`Troisième jour. Cent mille personnes devant le parlement. Sur les pancartes, les photos des enfants tués à Valvert.

Deniz lit le dernier sondage : ${st.halk>=55?'ton soutien est élevé, mais fragile.':st.halk>=35?'trente-huit pour cent. L\'opinion hésite.':'vingt-neuf pour cent. L\'opinion ne te fait pas confiance.'}

À la télévision, le chef de l'opposition déclare « Le Président a peur » et annonce une motion de censure. Le vote aura lieu dans quatre jours.

Une lettre arrive de Valvert. Écrite par la mère d'un des enfants tués. Une seule ligne :

*« Je ne veux pas venger mon fils. Je veux qu'aucune autre mère ne vive ça. »*`,
 ch:['Montre les preuves au parlement en séance à huis clos.','Va à Valvert. Rencontre les familles une à une.','Décrète l\'état d\'urgence et interdis les manifestations.']},
t1:{ti:'Kessel',b:(st,fl)=>`${fl.visited?'À Valvert, un vieil homme te prend la main : « Ne faites pas la guerre, ne perdons pas aussi nos enfants. » Les caméras filment tout.\n\n':fl.emergency?'Cordons de police dans les rues. Les manifestations sont dispersées. La presse étrangère parle d\'un « tournant autoritaire ».\n\n':''}Minuit, une liaison vidéo chiffrée. À l'écran, Ivar Kessel. Il paraît soixante ans, mais ses yeux sont aussi las que ceux d'un homme de quatre-vingts ans.

— Je vais vous dire la vérité. Les unités de Morav s'apprêtent à encercler la capitale. Il me reste deux divisions fidèles. Si je connais l'emplacement exact du centre de commandement de Morav, je peux le faire arrêter cette nuit.

Il marque une pause.

— Mais je veux une chose de plus. Morav va organiser une nouvelle provocation à la frontière. Je vous en prie… ne ripostez pas. Si vous tirez une seule balle, mon peuple se rangera derrière lui.`,
 ch:['Donne-lui l\'emplacement du centre de commandement de Morav.','D\'abord, je veux des excuses. Pour Valvert, publiquement.','Ne promets rien. Raccroche.'],
 why:['Tu ne sais pas où est Morav ; tu n\'as encore rien demandé à Kerem',null,null]},
t2:{ti:'Provocation',b:(st,fl)=>`${fl.apology?'Le lendemain matin, Kessel passe à la télévision et présente ses excuses pour Valvert. « Ce n\'est pas le peuple de Vaskar qui a fait ça », dit-il. Les chaînes de Morav le déclarent traître.\n\n':''}Le lendemain, 14 h 20. Le poste frontière de Colline-sur-Val est sous le feu de l'artillerie. Trois de nos soldats sont tués.

Kerem confirme aussitôt : les tirs viennent des batteries de Morav. Exactement comme l'avait dit Kessel.

Tuna se lève. Ses yeux sont rouges :

— Monsieur le Président, trois de nos soldats sont morts. Si cette armée ne riposte pas, plus personne ne nous prendra au sérieux. Donnez-moi l'autorisation.`,
 ch:['Riposte limitée : fais taire uniquement la batterie qui a tiré.','Ne riposte pas. Tiens ta parole envers Kessel.','Lance une campagne aérienne de grande ampleur. Détruis l\'armée de Morav.']},
u1:{ti:'La capitale brûle',b:(st,fl)=>`${fl.fullWar?'Nos avions pilonnent les positions de Morav jusqu\'au matin. Morav passe à la télévision en hurlant : « Peuple de Vaskar ! L\'ennemi nous attaque ! » La population se range derrière lui. Même les divisions fidèles à Kessel le rejoignent.\n\n':''}2 h. Images en direct de la capitale vaskarienne : des chars dans les rues, des combats autour du palais présidentiel.

Morav a lancé son coup d'État.

${fl.gaveLoc?'Mais quelque chose tourne mal pour lui : son centre de commandement est encerclé par les unités fidèles à Kessel. Morav est sur le terrain, mais sans cerveau.':'Kessel est piégé dans le palais. Ses unités fidèles sont dispersées.'}

La ligne privée de Kessel clignote. Sa voix passe à peine, des coups de feu derrière :

— L'aviation de Morav s'apprête à bombarder la capitale. Si vous fermez votre espace aérien à ses avions, ils ne pourront pas contourner par la frontière. Je gagnerai cette nuit. Je serai votre débiteur.`,
 ch:['Ferme notre espace aérien aux avions de Morav. Intercepte-les si nécessaire.','Attends. Tu parleras avec le vainqueur.','C\'est l\'occasion : frappe les chars de Morav à la frontière.']},
u2:{ti:'Avant l\'aube',b:(st,fl)=>`${fl.helpKessel?'3 h 30. Six chasseurs de Morav approchent de notre frontière. Devant eux, nos avions. Un seul avertissement radio. Les pilotes de Morav font demi-tour.':fl.wait?'Jusqu\'à 5 h, impossible de savoir qui l\'emportera. Dans la capitale, on se bat jusqu\'au matin.':'Les combats à la frontière s\'étendent. Les deux armées de Vaskar, celle de Kessel et celle de Morav, s\'unissent contre le même ennemi : toi.'}

${fl.fullWar?'Tuna affiche une carte à l\'écran. « En trois jours, nous pouvons avancer jusqu\'à Plaine Noire », dit-il. Aylin enfouit son visage dans ses mains.':fl.helpKessel&&fl.gaveLoc?'6 h 10. La voix de Kessel sur la ligne, calme cette fois : « Morav a été arrêté. C\'est fini. »':fl.helpKessel?'Kessel tient le palais. Mais Morav est toujours libre ; ses unités se replient vers le nord.':'Au matin, Vaskar est coupé en deux. Kessel tient le sud, Morav le nord.'}

À 9 h, tu feras une déclaration au monde. Toutes les caméras seront braquées sur toi.`,
 ch:['Continuer']},
v1:{ti:'La tribune',b:(st,fl)=>`9 h. La salle de presse est pleine. Des correspondants de quarante pays. Le drapeau derrière toi.

${fl.fullWar?'Dans un coin de l\'écran, des images en direct : des villages en feu à la frontière. Des deux côtés.':'Dans un coin de l\'écran, le marché de Valvert. Nettoyé, mais encore noirci.'}

Tu tiens le discours préparé par Deniz. Mais il a trois fins différentes ; c'est toi qui choisiras laquelle lire.

${st.halk<35?'Le vote de la motion de censure a lieu dans deux jours. Ta majorité au parlement fond.':''}`,
 ch:['Montre toutes les preuves : Morav a frappé Valvert, la vidéo était fausse. Propose la paix.','Proclame la victoire : « Notre ennemi a payé le prix. »','« Nous rompons toutes relations avec Vaskar. » Ferme la frontière.','Étends la guerre : « Nous irons jusqu\'à Plaine Noire. »'],
 why:['Une offre de paix en pleine guerre ne convainc personne',null,null,null]},
end_baris:{b:(st,fl)=>`Sur les écrans s'affichent la trajectoire du drone, l'analyse du carburant, la source de la fausse vidéo. Un murmure parcourt la salle.

${fl.gaveLoc?'À la même heure, le procès de Morav s\'ouvre à Vaskar.':'Une semaine plus tard, Morav est livré dans le nord par ses propres officiers.'}

Un mois plus tard, tu retrouves Kessel à Valvert. Un mémorial est érigé sur le marché. Kessel lit un à un les noms des neuf morts et serre la main de chaque famille.

${fl.restraint?'Tu rends visite en personne aux familles des trois soldats tués à Colline-sur-Val. Un père te dit : « La mort de mon fils n\'est pas devenue une guerre. Ça me suffit. »':''}

La motion de censure est retirée. Pour la première fois, tu dépasses les soixante pour cent dans les sondages.

La mère de Valvert écrit une autre lettre. Deux lignes cette fois :

*« Aucune autre mère n'a vécu ça. Merci. »*`},
end_soguk:{b:(st,fl)=>`La guerre n'éclate pas. Mais la paix ne vient pas non plus.

${fl.wait?'Vaskar est coupé en deux ; Morav au nord, Kessel au sud. Les deux camps t\'accusent.':'La frontière ferme. Les ambassadeurs sont rappelés.'} Des deux côtés de la frontière, les soldats vont se toiser pendant des années.

Le marché de Valvert rouvre, mais il n'est plus jamais aussi animé. Les jeunes de la ville partent pour les grandes villes.

Tu survis à la motion de censure de justesse. Chaque jour, l'opposition parle de « justice inachevée ».

Un soir, tu t'assois dans la Cellule de crise vide. Les écrans sont éteints. La ligne privée de Kessel ne sonne jamais.

*Tu as empêché une guerre. Mais tu n'as pas su bâtir le pont qui empêcherait la suivante.*`},
end_savas:{b:`Avant la fin de ton discours, des combats éclatent en trois points de la frontière.

Les deux armées de Vaskar sont désormais sous un seul drapeau : celui de Morav. Une semaine plus tard, Kessel est déclaré « disparu ».

La guerre dure neuf mois. Vous atteignez Plaine Noire, mais vous ne pouvez pas la tenir. Finalement, la frontière est retracée là où elle était avant la guerre.

À Valvert, neuf personnes sont mortes. Dans cette guerre, onze mille.

Des années plus tard, un livre d'histoire écrit que l'attaque de Valvert était un coup monté par un général putschiste. Que tu as fait exactement ce que voulait Morav. La dernière phrase du livre :

*« Les preuves étaient là. Mais personne n'a voulu attendre. »*`},
end_zafer:{b:`En trois semaines, l'armée de Morav s'effondre. Morav est arrêté dans une maison de village. Kessel revient au pouvoir dans une capitale dévastée, mais c'est désormais un homme faible.

Un air de victoire flotte sur le pays. Tes sondages crèvent le plafond. Des drapeaux sur les places.

Mais les chiffres sont froids : quatre mille trois cents soldats, des deux côtés. Des milliers de civils dans les villages frontaliers. Dix fois Valvert.

Un jour, la deuxième lettre de la mère de Valvert arrive sur ton bureau :

*« Vous avez vengé mon fils. Combien de mères sont comme moi, maintenant ? »*

Tu ranges la lettre dans ton tiroir. Chaque matin, tu la ressors et tu la lis.

*Tu as gagné. Mais tu ne sais plus ce que gagner veut dire.*`},
end_dusus:{b:`Pendant que le parlement vote la motion de censure, tu éteins la télévision. Tu connais déjà le résultat.

La population a cessé de te faire confiance. Les rues se sont embrasées, le gouvernement s'est disloqué, tes collaborateurs ont démissionné les uns après les autres.

La première décision du gouvernement provisoire qui te remplace est de marcher vers la frontière. Le plan de Tuna Kara. Exactement ce qu'attendait Morav.

En quittant le palais, Aylin te raccompagne jusqu'à la porte.

— Vous avez essayé de faire ce qui était juste, dit-elle. Mais vous n'avez pas su l'expliquer aux gens.

*Dans une crise, avoir raison ne suffit pas. Il faut que les gens t'écoutent.*`}
}};
})();
