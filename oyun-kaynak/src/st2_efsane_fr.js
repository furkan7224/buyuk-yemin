/* EFSANE BİRLİK · couche française */
(function(){
TALE_FR.efsane={
meta:{ti:'Compagnie Légendaire',genre:'Drame · Guerre',sub:'La compagnie dont personne ne veut. Le pont que personne ne peut tenir.',
 pitch:'Tu prends le commandement de la « Compagnie maudite ». Une division de quarante chars arrive et tu dois tenir le pont soixante-douze heures. Mais des milliers de civils marchent aussi vers le pont, et l\'ordre du QG est clair : si tu ne peux pas le tenir, fais-le sauter. Cette compagnie a déjà payé une fois le prix de sa conscience. Cette fois, la décision t\'appartient.',
 chapters:[{ti:'La Compagnie maudite',sub:'Des soldats auxquels personne ne croit'},{ti:'Premier jour',sub:'Des chars et un tireur d\'élite'},{ti:'La foule',sub:'L\'ordre de 18 h'},{ti:'Le siège',sub:'Les munitions s\'épuisent'},{ti:'Le dernier matin',sub:'La soixante-douzième heure'}],
 statDefs:[['moral','Moral','var(--acc)'],['muhimmat','Munitions','var(--red)'],['saygi','Respect','var(--blue)']]},
medal:'Médaille d\'or de Pont-de-Pierre',
end:{efsane:'Légende',sonduras:'Dernier carré',geri:'Repli',kul:'Cendres',dagilma:'Débandade'},
scenes:{
a1:{ti:'Pont-de-Pierre',b:`Tu arrives à Pont-de-Pierre au coucher du soleil. Un pont de pierre bicentenaire sur la rivière Sarp. Le dernier passage intact entre l'est et l'ouest du pays.

La *3e compagnie* t'attend. Soixante-quatre soldats. Le reste de l'armée leur donne un autre nom : *la Compagnie maudite.*

Il y a un an, ils ont perdu un pont à Sarıçay. Leur commandant, le capitaine Kaya, est passé en cour martiale et il est mort en prison. Depuis, chaque lieutenant envoyé ici a demandé sa mutation ou est reparti blessé.

Un seul homme vient t'accueillir : l'*adjudant-chef Hızır Demirtaş.* Cinquante-deux ans, trente ans de service. Il salue, mais ses yeux ne sourient pas.

— Bienvenue, mon lieutenant. Notre dernier lieutenant a tenu trois jours. Ils ont ouvert les paris sur vous.

Derrière lui, dans les tranchées, des soldats jouent aux cartes. Personne ne lève la tête.`,
 ch:['Fais sonner le rassemblement. Montre tout de suite qui tu es.','Prends Hızır à part : « Parlez-moi de cette compagnie. »','Assieds-toi avec les soldats et joue une main.']},
a2:{ti:'Les arches',b:(st,fl)=>`${fl.hizirTalk?'Hızır allume une cigarette. « Ce sont de bons soldats, mon lieutenant. Mais ils ne croient plus personne. » Puis il t\'emmène au pont.\n\n':''}Sur les piles du pont, des explosifs posés par le génie. Le *soldat Emre* vérifie les câbles ; la compagnie l'appelle « le Professeur », il a abandonné ses études d'ingénieur civil pour venir.

— Quarante kilos sur trois piles, mon lieutenant. Un bouton, et deux siècles finissent dans la rivière en dix secondes.

Sur la colline, entre les rochers, des jumelles brillent : le *sergent Zeynep Aral*, la tireuse d'élite de la compagnie. Elle surveille la route de l'est, celle par où viendra l'ennemi.

Tu dois décider comment organiser la défense.`,
 ch:['Creuse des tranchées sur la rive est, devant le pont. Tiens la route de là.','Replie-toi sur la rive ouest. Garde le pont sous le feu depuis l\'autre côté.','Mine la route, et que Zeynep la couvre depuis la colline.']},
a3:{ti:'Le sondage',b:(st,fl)=>`Minuit. La voix de Zeynep à la radio :

— Deux blindés sur la route. Reconnaissance. Ils nous testent.

Feux éteints, ils approchent lentement. ${fl.mines?'Trois cents mètres jusqu\'au champ de mines.':fl.fwd?'Quatre cents mètres jusqu\'aux tranchées est.':'Cinq cents mètres jusqu\'à l\'entrée est du pont.'}

Les soldats te regardent. C'est ton premier test avec cette compagnie.`,
 ch:['Retiens le feu. Laisse-les approcher, puis tends une embuscade.','Zeynep, feu à volonté : les conducteurs d\'abord.','Ne tire pas du tout. Qu\'ils ne voient pas vos positions.']},
a4:{ti:'Sarıçay',b:(st,fl)=>`${fl.firstWin?'Les deux blindés brûlent. Pour la première fois, tu entends rire dans les tranchées.':fl.hidden?'Les blindés s\'avancent jusqu\'au pont puis font demi-tour. Tu ne sais pas ce qu\'ils ont vu.':'Les blindés se replient. Premier contact : match nul.'}

Vers l'aube, Hızır s'assoit à côté de toi. Après un long silence, il parle :

— Vous voulez savoir pour Sarıçay, je le sais. Je vais vous raconter. Il y avait trois cents civils sur le pont. Des femmes, des enfants. Le QG a dit « Faites sauter ». Le capitaine Kaya ne l'a pas fait. Les civils sont passés, mais les chars ennemis aussi. Le QG nous a appelés « la compagnie qui a perdu le pont ». On a jugé Kaya.

Il écrase sa cigarette.

— Cette compagnie n'est pas maudite, mon lieutenant. Elle paie le prix de sa conscience.`,
 ch:['« Kaya a fait ce qu\'il fallait. »','« Les ordres sont les ordres, adjudant-chef. Ici, ce sera comme ça. »','Ne dis rien. Écoute.']},
a5:{ti:'72 heures',b:(st,fl)=>`À l'aube, la radio grésille. Le *colonel Sezer*, au QG :

— Lieutenant, écoutez. La 4e division blindée de Vaskar fait mouvement. Quarante chars, deux régiments d'infanterie. Leur objectif, c'est votre pont.

Un silence.

— Nos renforts peuvent être là dans soixante-douze heures. D'ici là, pas un char ne passe ce pont. Si vous ne pouvez pas le tenir, faites-le sauter. Compris ?

— Compris, mon colonel.

— Encore une chose. Devant la division, il y a une colonne de réfugiés. Des milliers de civils. Ils marchent vers votre pont.

La radio se tait. Hızır et toi échangez un regard. Vous pensez la même chose.

*Sarıçay.*`,
 ch:['Continuer']},
b1:{ti:'Préparatifs',b:`L'avant-garde de la division sera là à midi. Tu as six heures et soixante-quatre soldats. Tu ne peux pas tout faire.

Hızır lit la liste :

— Les tranchées sont peu profondes. On a douze roquettes antichars. Deux caisses de mines. Il y a une station-service abandonnée au village. Et le Professeur a une idée.

Emre s'avance, enthousiaste :

— À l'est du pont, la route passe entre deux rochers. Si on mine là, le premier char bloque la route et les autres sont coincés.`,
 ch:['Approfondis les tranchées. Protège d\'abord tes soldats.','Le plan d\'Emre : des mines entre les rochers.','Récupère carburant et bouteilles à la station-service. Faites des cocktails Molotov.']},
b2:{ti:'Midi',b:(st,fl)=>`À 12 h 10, le premier obus tombe dans la rivière. Puis un autre. Puis le sol se met à trembler.

Six chars, l'infanterie derrière, arrivent par l'est. ${fl.choke?'Dès que le premier char s\'engage entre les rochers, la mine d\'Emre explose. Le char bloque la route ; les suivants s\'arrêtent.':fl.trench?'Dans les tranchées profondes, tes soldats encaissent le bombardement sans perte.':fl.molotov?'Les bouteilles sont prêtes. Mais les chars ne sont pas encore à portée.':'Le pilonnage martèle les tranchées.'}

L'opérateur radio, le *caporal Can*, crie :

— Mon lieutenant, le char de tête est à trois cents mètres du pont !`,
 ch:['Can et Emre contournent par le chemin latéral et frappent le char à la roquette.','Zeynep abat les officiers. Une attaque sans tête se disloque.','Laisse les chars approcher et accueille-les aux Molotov.'],
 why:[null,null,'Tu n\'as pas préparé de Molotov']},
b3:{ti:'La balle',b:(st,fl)=>`${fl.canHurt?'Can a été touché au bras, mais le char a reculé. L\'attaque est repoussée, à un prix élevé.':'L\'attaque est repoussée. Deux chars brûlent sur la route de l\'est.'}

L'après-midi, un nouveau problème : un tireur d'élite fait feu depuis le village en ruine sur le versant d'en face. Tu as perdu deux soldats. Personne ne peut sortir la tête de la tranchée.

Zeynep rampe jusqu'à toi :

— Mon lieutenant, il est pour moi. À la tombée de la nuit, j'entre dans le village. Seule. Je le trouverai.

Hızır fronce les sourcils :

— Elle ne doit pas y aller seule.`,
 ch:['Laisse partir Zeynep. C\'est la meilleure.','Hızır l\'accompagne. Deux paires d\'yeux valent mieux qu\'une.','Ne risque personne. Fumigènes, et changez de position.']},
b4:{ti:'Premières lueurs',b:(st,fl)=>`${fl.zeynepHero?'À minuit, un seul coup de feu. Puis la voix de Zeynep à la radio : « C\'est fait. » La compagnie l\'appelle désormais « l\'Aigle ».':fl.zeynepHurt?'On ramène Zeynep blessée à l\'épaule. Elle n\'a pas eu le tireur. Elle refuse de confier son fusil à quelqu\'un d\'autre.':fl.hizirHurt?'Le tireur est réduit au silence, mais Hızır est blessé à la jambe. « Une égratignure », dit-il. Ce n\'en est pas une.':'Toute la nuit, le tireur fait feu par intermittence.'}

2 h du matin. Sur la route de l'est apparaissent des centaines de petites lumières. Des lampes. Des bougies. Des phares.

Les réfugiés arrivent.

Le premier à atteindre le pont est un vieil homme, son petit-fils dans les bras. Derrière lui, une foule. Tous se retournent avec crainte.

Hızır se penche à ton oreille :

— L'ennemi glisse des hommes parmi eux, mon lieutenant. Toujours.`,
 ch:['Ouvre le pont. Installe un point de contrôle et laisse passer tout le monde.','Ouvre le pont, mais fouille chacun.','Ferme le pont. Tu ne peux pas prendre le risque.']},
c1:{ti:'18 heures',b:(st,fl)=>`${fl.spyCaught?'Lors de la fouille, vous avez trouvé une petite radio cousue dans la doublure du manteau d\'un homme. Un observateur d\'artillerie. Il allait transmettre les coordonnées de vos positions.\n\n':''}${fl.closed?'Des milliers de personnes se sont massées à l\'entrée du pont. Ils crient, ils supplient. Tes soldats évitent ton regard.\n\n':''}Deuxième jour, midi. Le colonel Sezer à la radio, d'une voix dure :

— Lieutenant, le gros de la division se masse en face de vous. Ils attaqueront cette nuit. Faites sauter le pont ce soir à 18 h et repliez-vous à l'ouest.

Tu regardes ta montre. Tu calcules la colonne. À 18 h, il y aura encore au moins deux mille personnes sur le pont.

Hızır ne dit rien. Il attend. Il se souvient de ce qu'un autre commandant a fait devant cette même radio il y a un an.`,
 ch:['« Ordre reçu, mon colonel. »','« Je demande six heures de plus. Que les civils passent, je tiens le pont. »','Coupe la radio. « Liaison perdue, mon colonel. »']},
c2:{ti:'Gagner du temps',b:(st,fl)=>`${fl.extended?'Un long silence. Puis Sezer : « Six heures. Pas une minute de plus. Et si un seul char passe, vous rejoindrez Kaya. »':fl.argued?'« Non, lieutenant. 18 h. » La radio se coupe.':fl.defy?'Tes soldats voient ce que tu as fait. Hızır hoche la tête. Quelque chose change dans la compagnie.':fl.obey?'Emre part vérifier les détonateurs. Hızır te tourne le dos.':''}

Quelle que soit ta décision, il faut ralentir l'ennemi. Si la division avance, elle écrasera la queue de la colonne.

Tu regardes la carte. Il y a trois options.`,
 ch:['Raid nocturne avec Hızır : incendiez les camions-citernes ennemis.','Emre fait sauter le col à l\'est pour le fermer.','Transporte les réfugiés avec les camions de la compagnie. Accélère la colonne.']},
c3:{ti:'Sur le pont',b:(st,fl)=>`${fl.fuelHit?'Le ciel nocturne vire à l\'orange. Les camions-citernes de la division brûlent. Ça les arrêtera au moins une journée.':fl.pass?'Les rochers des deux côtés du col s\'effondrent sur la route. Les chars devront faire le tour.':fl.trucks?'Les bennes des camions sont pleines d\'enfants. La colonne accélère.':'Le raid a échoué. Trois soldats ne sont pas revenus.'}

${fl.spyCaught?'Toute la nuit, l\'artillerie ennemie tire au hasard sans trouver de cible.':fl.closed?'Tu finis par devoir ouvrir le pont ; la foule allait forcer le point de contrôle.':'À minuit, l\'artillerie ennemie frappe le point de contrôle en plein. Quelqu\'un a donné les coordonnées. Il y a des pertes parmi les civils et les soldats.'}

17 h 40. ${fl.extended?'Le délai supplémentaire expire à minuit.':'Il reste vingt minutes avant 18 h.'}

Emre est au détonateur. Ses mains tremblent. Six cents personnes sont sur le pont ; des centaines d'autres arrivent derrière. À l'est, la poussière des chars s'élève à l'horizon.

— J'attends les ordres, mon lieutenant.`,
 ch:['« Fais sauter. »','« Attends. On tient le pont jusqu\'au dernier civil. »']},
d1:{ti:'La rive est',b:(st,fl)=>`Le dernier civil franchit le pont à 3 h du matin. Une jeune femme avec un bébé dans les bras. Elle se retourne, regarde tes soldats et dit seulement : « Que Dieu vous bénisse. »

Puis la division attaque.

Vous vous battez toute la nuit sur la rive est. ${fl.fuelHit||fl.pass?'L\'ennemi arrive lentement, en ordre dispersé ; le temps gagné porte ses fruits.':'L\'ennemi arrive en force.'} À l'aube, la moitié des tranchées sont détruites et les munitions presque épuisées.

Hızır s'approche${fl.hizirHurt?', en traînant la jambe':''} :

— Mon lieutenant. Au village de Gölbaşı, l'ennemi a un dépôt de munitions. Vingt gardes. Si on y va cette nuit…`,
 ch:['Attaque le dépôt avec Hızır.','Fais sauter le pont et replie-toi à l\'ouest. Les civils sont sauvés ; ça suffit.','Reste en position. Compte chaque cartouche.']},
d2:{ti:'Les Loups',b:(st,fl)=>`${fl.depot?'Vous revenez du dépôt avec des caisses de roquettes et de munitions sur le dos. Les soldats hurlent de joie.':fl.hizirDead?'Hızır ne revient pas du raid. La dernière fois que tu l\'as vu, il était resté en arrière pour vous couvrir, toi et un soldat blessé. Dans sa poche, tu trouves une lettre. Sur l\'enveloppe, un seul mot : « À mon lieutenant. »\n\n« Je n\'ai pas pu sauver Kaya. Sauvez-vous. Ces gamins ne sont pas maudits. »':'Toute la journée, l\'ennemi renouvelle ses assauts. Après chacun, il reste moins de soldats debout.'}

Au début de la troisième nuit, les soldats se rassemblent autour du feu. Vous n'êtes plus que quarante et un. Quelqu'un commence à fredonner la vieille marche de la compagnie. Puis un autre.

Pour la première fois depuis Sarıçay, ils s'appellent par leur ancien nom : *les Loups.*

Tous te regardent. Ils attendent que tu dises quelque chose.`,
 ch:['« On nous a écrit Sarıçay. Pont-de-Pierre, c\'est nous qui l\'écrirons. »','« Ceux qui veulent partir peuvent partir. Je ne blâmerai personne. »','Ne dis rien. Joins-toi à la marche.']},
e1:{ti:'La soixante-douzième heure',b:(st,fl)=>`${fl.freeChoice?'Personne ne part. Un soldat dit : « Où voulez-vous que j\'aille, mon lieutenant ? C\'est ma maison, ici. »\n\n':''}Le dernier matin. Six heures avant l'arrivée des renforts.

La division se rassemble une dernière fois : vingt chars, un régiment d'infanterie derrière. Cette fois, ils viendront tous en même temps.

Emre tient le détonateur :

— Mon lieutenant, j'ai une idée. On laisse les chars s'engager sur le pont. Quand ils sont au milieu, je fais sauter. On en envoie deux dans la rivière, les autres restent coincés en face.

Can lève les yeux de sa radio :

— Mais le QG a dit qu'à l'arrivée des renforts, ils auraient besoin du pont pour la contre-attaque. S'il reste debout, c'est nous qui renversons la guerre.

Zeynep charge son fusil. La décision finale t'appartient.`,
 ch:['Garde le pont debout. Défends la rive est jusqu\'à la dernière balle.','Le plan d\'Emre : attire les chars sur le pont et fais-le sauter au milieu.','Fais sauter maintenant et replie-toi. Garde en vie les soldats qui te restent.']},
e2:{ti:'Nuage de poussière',b:(st,fl)=>`${fl.intact?'Pendant quatre heures, vous tenez l\'extrémité est du pont. Un char atteint le milieu de l\'arche ; Zeynep l\'arrête d\'une seule balle dans la fente de visée du conducteur. Les autres restent coincés derrière le char en flammes.':'Quand les deux premiers chars atteignent le milieu du pont, Emre appuie sur le bouton. Deux siècles de pierre sombrent dans la rivière avec les chars. Bloquée sur l\'autre rive, la division ne peut plus avancer.'}

9 h 12. Un grondement vient de l'ouest. D'abord des hélicoptères, puis une longue colonne blindée.

Les renforts sont là. Soixante-douze heures se sont écoulées.

La voix du colonel Sezer arrive à la radio. Cette fois, elle sonne autrement :

— Lieutenant… le pont est toujours à vous ?`,
 ch:['« Le pont appartient aux Loups, mon colonel. »']},
end_efsane:{b:(st,fl)=>`${fl.intact?'Les renforts lancent la contre-attaque en franchissant le pont que tu as tenu. En une semaine, la division de Vaskar est repoussée au-delà de la frontière.':'Les renforts passent trois jours plus tard sur un pont provisoire conçu par Emre. Pont-de-Pierre n\'existe plus, mais la division non plus.'}

Douze mille personnes de la colonne de réfugiés ont atteint l'ouest saines et sauves. Les journaux les appellent « les enfants de Pont-de-Pierre ».

Un mois plus tard, une cérémonie a lieu dans la capitale. Un ruban est noué au drapeau de la 3e compagnie. Puis un officier monte à la tribune et lit une décision longtemps attendue : la condamnation du capitaine Kaya est annulée. Le dossier de Sarıçay est rouvert.

${fl.hizirDead?'Tu portes la lettre de Hızır dans ta poche. À la cérémonie, tu tiens le drapeau à sa place.':'Hızır tient le drapeau pendant la cérémonie. Il se tourne vers toi et te fait un clin d\'œil. Pour la première fois en trente ans.'}

Le reste de l'armée donne désormais un autre nom à la compagnie.

*La Compagnie Légendaire.*`},
end_sonduras:{b:(st,fl)=>`Le dernier assaut engloutit l'extrémité est du pont. Une explosion te projette au sol. Le ciel tourne, les bruits s'éloignent.

La dernière chose que tu entends, c'est le cri d'Emre et le fracas des pierres du pont qui s'effondrent.

Les renforts arrivent deux heures plus tard. Le pont n'est plus, mais la division n'est pas passée. Sur la rive ouest, ce ne sont pas quarante et un, mais dix-neuf Loups qui sont encore en vie.

On t'enterre sur une petite colline au bord de la rivière. ${fl.hizirDead?'À côté de Hızır.':'Hızır reste une heure immobile devant ta tombe.'} De leurs propres mains, les soldats gravent une phrase sur la pierre :

*« On nous croyait maudits. Lui a cru en nous. »*

Douze mille personnes de la colonne de réfugiés ont été sauvées. Aucune ne connaît ton nom. Mais chaque année, ce jour-là, quelqu'un dépose des fleurs sur la colline.`},
end_geri:{b:(st,fl)=>`Emre appuie sur le bouton. Pont-de-Pierre s'effondre dans la rivière dans un grondement sourd. Les civils étaient passés depuis longtemps.

Vous vous repliez à l'ouest. Derrière vous, la division s'arrête sur la berge ; sans pont, elle ne peut avancer. Mais le passage nécessaire à une contre-attaque a disparu lui aussi. La guerre va durer des mois.

Le rapport du QG contient une phrase : « La 3e compagnie a abandonné sa position avant l'heure ordonnée. »

La compagnie est de nouveau « maudite ». Mais tu le sais : cette fois, personne n'a été laissé derrière. Ni les civils, ni les soldats.

${fl.hizirDead?'La lettre de Hızır est dans ta poche.':'Hızır marche à côté de toi. « Kaya aurait fait pareil », dit-il. Il ne dit pas si c\'est bien ou mal.'}

*Vous n'êtes pas devenus une légende. Mais vous êtes vivants.*`},
end_kul:{b:(st,fl)=>`Emre hésite un instant. Puis il ferme les yeux et appuie sur le bouton.

Des heures plus tard, tu entends encore ce bruit.

La division reste de l'autre côté de la rivière. Le colonel Sezer te félicite à la radio. Il dit que la mission a été accomplie. Le rapport mentionne les pertes civiles en une seule ligne.

Cette nuit-là, Emre disparaît de la compagnie. Trois jours plus tard, on le retrouve assis sur la berge, près des ruines du pont.

${fl.strict?'Hızır ne t\'appelle plus jamais « mon lieutenant ». Seulement « commandant ».':'Hızır ne te dit qu\'une chose : « Kaya n\'a pas fait ça. Vous, si. »'}

Un an plus tard, un nouveau lieutenant arrive à la compagnie. Les soldats jouent aux cartes ; personne ne lève la tête.

*La compagnie est toujours maudite. Et désormais, c'est à cause de toi.*`},
end_dagilma:{b:`Un matin, tu te réveilles et la moitié des tranchées sont vides.

Les soldats sont partis en silence pendant la nuit. Certains vers l'ouest, d'autres qui sait où. Ceux qui restent ne te regardent même pas.

Hızır vient te voir une dernière fois :

— Vous n'avez pas su leur donner une raison, mon lieutenant. Un homme ne meurt pas pour quelque chose en quoi il ne croit pas.

Ce midi-là, la division atteint le pont. Emre appuie sur le détonateur, mais trop tard. Trois chars sont déjà passés.

La cour martiale dure un mois. Sur la couverture du dossier, un titre familier : *3e compagnie.*

*La malédiction a gagné une fois de plus.*`}
}};
})();
