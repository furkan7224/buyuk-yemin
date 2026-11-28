/* KÖSTEBEK · couche française */
(function(){
TALE_FR.kostebek={
meta:{ti:'La Taupe',genre:'Espionnage · Thriller',sub:'Il y a un traître au quartier général. Et il sait qui tu es.',
 pitch:'Votre agent le plus précieux a été tué ; seules cinq personnes connaissaient le lieu du rendez-vous. Dans cinq jours commence l\'opération Porte de Fer, avec douze mille soldats. Un colonel endetté, une cryptographe secrète, un aide de camp zélé et une employée discrète qui apporte du thé à tout le monde. Trouve la taupe. Mais attention : elle t\'observe aussi.',
 chapters:[{ti:'La fuite',sub:'Grue est mort'},{ti:'Les suspects',sub:'Chacun a un secret'},{ti:'L\'appât',sub:'Le piège du canari'},{ti:'La traque',sub:'Le courrier du vendredi'},{ti:'Porte de Fer',sub:'La dernière nuit'}],
 statDefs:[['kanit','Preuves','var(--acc)'],['gizlilik','Couverture','var(--blue)'],['guven','Confiance','var(--green)']]},
medal:'Ordre du Chasseur d\'ombres',
end:{kapan:'Le piège',cifte:'Double jeu',yanlis:'La mauvaise personne',kacis:'La fuite',yanik:'Grillé'},
scenes:{
k1:{ti:'Grue',b:`Ton téléphone sonne à 4 h 10.

— Grue est mort.

*Grue* était votre agent le plus précieux à l'intérieur de Vaskar. Hier soir à 21 h, une réunion secrète s'est tenue au QG de l'Armée du Nord, et on y a parlé du prochain lieu de rendez-vous de Grue. À minuit, Grue a été retrouvé exactement à cet endroit, une balle dans la tête.

Au matin, le *général Orhan Bilgin* te convoque dans son bureau. Il ferme lui-même la porte à clé.

— Il y avait quatre personnes dans cette pièce, capitaine. Plus l'employée qui a porté le compte rendu aux archives. L'une d'elles travaille pour l'ennemi. Dans cinq jours commence *Porte de Fer*. Douze mille soldats. Si le plan fuit…

Il ne finit pas sa phrase.

— Vous avez cinq jours. Personne ne saura qui vous êtes. Officiellement, vous êtes ici pour un audit.`,
 ch:['Demande les comptes rendus de la réunion et les registres des archives.','Récupère discrètement les relevés téléphoniques et les registres d\'accès de chacun.','« Mon général, que personne d\'autre ne le sache. Pas même votre aide de camp. »']},
k2:{ti:'L\'auditeur',b:(st,fl)=>`${fl.logs?'Les relevés sont intéressants : le colonel Erim a passé un long appel interurbain à minuit.\n\n':''}${fl.minutes?'En lisant le compte rendu, un détail t\'arrête : la copie des archives a été reçue vingt minutes seulement après la réunion.\n\n':''}À la réunion de midi, on te présente comme auditeur. Quatre personnes autour de la table :

Le *colonel Nevzat Erim*, chef des opérations. Il parle fort et regarde sans cesse sa montre.

Le *commandant Leyla Sarp*, cryptographe. Elle ne sourit jamais. Elle te regarde une fois, longuement, puis retourne à ses notes.

Le *lieutenant Kaan Demir*, aide de camp du général. Vingt-six ans, zélé, il sert le café à tout le monde.

Et près de la porte, un plateau de thé à la main, *Sevim Akın*. Employée aux archives, vingt-deux ans de maison. Le genre de personne que personne ne remarque.

Qui vas-tu surveiller de près en premier ?`,
 ch:['Le colonel Erim. Quelque chose l\'inquiète.','Le commandant Sarp. Il y avait quelque chose dans sa façon de te regarder.','Le lieutenant Demir. Il a accès à tout ce qu\'a le général.']},
k3:{ti:'Première piste',b:(st,fl)=>`${fl.watch==='nevzat'?'À midi, le colonel Erim descend au parking et téléphone dans sa voiture. La vitre est entrouverte. « Je t\'ai dit que tu aurais ton argent vendredi ! Ne t\'approche pas de ma famille ! » crie-t-il.\n\nIl doit de l\'argent à quelqu\'un. Beaucoup.':fl.watch==='leyla'?'À 20 h, le commandant Sarp quitte le QG et, au lieu de prendre le bus, marche. Au café en face de la gare, elle retrouve un homme. Une enveloppe change de mains sur la table.\n\nTu ne vois pas le visage de l\'homme.':'Chaque vendredi après-midi, le lieutenant Demir descend en ville. Il passe à la poste et expédie les lettres personnelles du général. Ce vendredi, il a une enveloppe de plus ; l\'écriture n\'est pas la sienne.\n\nLe guichetier le connaît ; ils plaisantent.'}

De retour au QG, tu croises Sevim à la porte de ton bureau. Souriante, elle te tend un verre de thé.

— Vous avez l'air fatigué, capitaine. J'en apporte à tout le monde, alors je me suis dit que vous en voudriez un aussi.`,
 ch:['Ouvre un dossier sur la personne que tu as suivie.','Bavarde un peu avec Sevim. Les archivistes savent tout.','Ne laisse rien paraître. Continue d\'observer.']},
k4:{ti:'Visiteur nocturne',b:(st,fl)=>`${fl.teaTalk?'Sevim parle de son défunt mari ; c\'était un pilote, mort il y a dix ans lors d\'un vol d\'entraînement. « Ils connaissaient la pièce défectueuse », dit-elle d\'une voix calme. « Personne n\'a jamais été jugé. » Puis elle change de sujet.\n\n':''}À minuit, tu retournes à ton bureau. Quelque chose cloche.

L'ordre des dossiers a changé. Très peu ; si peu que personne ne s'en apercevrait. Le cadran de ton coffre a tourné de deux crans vers la droite par rapport à là où tu l'avais laissé.

Quelqu'un a fouillé ici.

Au coin du bureau, un verre de thé. Encore tiède.`,
 ch:['Installe dans ton bureau un piège à poussière et une caméra cachés.','Préviens immédiatement le général.','Fais comme si tu n\'avais rien remarqué.']},
k5:{ti:'Le Jardinier',b:(st,fl)=>`7 h. Le commandant Sarp te convoque au centre d'écoute. Elle est encore plus pâle que d'habitude.

— Cette nuit, nous avons déchiffré un message du renseignement de Vaskar. Je veux que vous le lisiez.

Elle te tend la feuille :

*« SOURCE JARDINIER SIGNALE : LE CONTRE-ESPIONNAGE A DÉSIGNÉ UN CAPITAINE. DÉGUISÉ EN AUDITEUR. SOURCE PAS EN DANGER. DOCUMENTS PORTE DE FER VENDREDI. »*

La feuille s'alourdit dans ta main.

La taupe sait qui tu es. Elle le savait avant ton arrivée.

Leyla baisse la voix :

— Nous sommes seuls, vous et moi, à avoir vu ce message, capitaine. Pour l'instant.`,
 ch:['Continuer']},
m1:{ti:'Le colonel',b:(st,fl)=>`Ton premier entretien est avec le colonel Erim. Sous prétexte d'audit.

Au bout de cinq minutes, il explose :

— Vous m'interrogez ? J'ai trente ans de service !

${fl.watch==='nevzat'||fl.logs?'Tu as son appel téléphonique. Des dettes. Des menaces. Un mobile parfait pour une taupe.':'Il cache quelque chose. Mais quoi ?'}`,
 ch:['Mets-lui sa dette sous le nez. Fais pression.','Examine discrètement ses relevés bancaires.','Laisse-le. Tout ça pourrait être du théâtre.']},
m2:{ti:'La cryptographe',b:(st,fl)=>`${fl.nevzatClear?'Le colonel Erim doit de l\'argent à un usurier. Le jeu. Honteux, mais ce n\'est pas de la trahison. L\'usurier n\'a aucun lien avec l\'ennemi. Et la nuit de la réunion sur Grue, le colonel était à l\'hôpital, au chevet de sa fille.\n\n':''}Au tour du commandant Sarp. Elle accepte l'entretien, mais dès la première question, elle se ferme.

Une ligne dans son dossier : son frère a émigré à Vaskar il y a dix ans. ${fl.watch==='leyla'?'Et tu l\'as vue prendre une enveloppe.':''}

— Où je passe mes soirées ne vous regarde pas, capitaine.`,
 ch:['Suis-la ce soir.','Interroge le général à son sujet. Si quelqu\'un sait quelque chose, c\'est lui.','Fais-la arrêter tout de suite. Son frère est là-bas, il y a des enveloppes.']},
m3:{ti:'Thé et courrier',b:(st,fl)=>`${fl.leylaClear?'Le général se tait longtemps, puis avoue : avec son accord, Leyla Sarp est en train de retourner un agent de Vaskar. Nom de code « Cygne ». Les enveloppes sont pour Cygne. « Touchez-la, et vous brûlez un an de travail. »\n\n':fl.followLeyla?'La nuit, Leyla retrouve le même homme à la gare. L\'enveloppe change encore de mains. Mais en partant, l\'homme lui serre la main, ébauche un salut militaire et se retient au dernier moment. Drôle de taupe.\n\n':fl.arrestLeyla?'Leyla est placée en garde à vue sans un mot. Le centre d\'écoute se retrouve sans cheffe.\n\n':''}Ton entretien avec Kaan est bref. Zélé, serviable, un peu vantard :

— Le général me confie tout, capitaine. J'expédie même ses lettres personnelles. Parfois Sevim me donne aussi les siennes, pour sa tante. Une vieille dame, elle ne comprend rien à internet.

En sortant, Sevim est dans le couloir. Un plateau de thé dans les mains. Elle sourit à Kaan comme à un fils.

Quelque chose commence à tourner dans ta tête. L'heure d'arrivée du compte rendu aux archives. Le thé tiède dans ton bureau. Les enveloppes que porte Kaan.`,
 ch:['Demande le dossier personnel de Sevim Akın.','Surveille Kaan de près. Les lettres passent par ses mains.','Enquête sur le frère de Leyla.'],
 why:[null,null,'Tu sais maintenant pourquoi Leyla est clean']},
y1:{ti:'Le piège du canari',b:(st,fl)=>`${fl.arrestLeyla?'Pendant la garde à vue de Leyla, le centre d\'écoute intercepte un nouveau message : « JARDINIER : L\'AUDITEUR A FAIT ARRÊTER SARP. IL FAIT DES ERREURS. » La taupe est toujours là. Et elle se moque de toi. Leyla est relâchée. Le regard du général sur toi change.\n\n':''}${fl.sevimFile?'Le dossier de Sevim Akın : son mari, le capitaine Cemil Akın, est mort il y a dix ans lors d\'un vol d\'entraînement. L\'enquête a été classée en « erreur de pilotage ». Cette année-là, Sevim a déposé trois requêtes. Aucune n\'a reçu de réponse.\n\n':''}Tu décides d'utiliser une méthode classique : *le piège du canari.*

Tu vas préparer un faux document contenant la date de lancement de Porte de Fer. Chaque suspect recevra une copie avec une date différente. La date qui parviendra à l'ennemi te dira qui est la taupe.

Colonel Erim : 12 mars. Commandant Sarp : 14 mars. Lieutenant Demir : 16 mars.

Mais tous les documents passeront d'abord par les archives.`,
 ch:['Place aussi une copie séparée aux archives : 18 mars.','Limite-toi aux trois officiers. Les archives ne font que transporter du papier.','Oublie le piège. Donne la vraie date et regarde qui s\'affole.'],
 why:['Tu n\'as aucune raison de soupçonner les archives',null,null]},
y2:{ti:'Quarante-huit heures',b:(st,fl)=>`${fl.trap?'La nuit, ta caméra enregistre quelque chose : une silhouette qui entre dans ton bureau. On ne voit pas le visage, mais elle porte un plateau.\n\n':''}Tu attends deux jours. Sans dormir.

La troisième nuit, Leyla t'appelle au centre d'écoute. Dans sa main, un message fraîchement déchiffré :

${fl.noTrap?'« JARDINIER : DATE RÉELLE PORTE DE FER CONFIRMÉE. »\n\nLa taupe a envoyé la vraie date. Et tu ne sais pas qui l\'a envoyée. L\'opération est désormais en danger.':fl.archiveCopy?'« JARDINIER : PORTE DE FER 18 MARS. »\n\n*Dix-huit.* La copie des archives.':'« JARDINIER : PORTE DE FER 16 MARS. »\n\n*Seize.* La copie du lieutenant Kaan Demir.'}`,
 ch:['Fais arrêter Kaan immédiatement.','Ne touche à personne. Remonte jusqu\'à la source.','Va voir le général et demande-lui de changer la date de l\'opération.','Fouille les archives en secret cette nuit.']},
y3:{ti:'La vérité',b:(st,fl)=>`${fl.arrestKaan?'Kaan pleure dans la salle d\'interrogatoire. « Je n\'ai rien fait ! Je portais juste des lettres ! » Il jure n\'avoir donné le document à personne. La copie posée sur son bureau, dit-il, il la rend aux archives chaque soir.\n\nChaque soir. Aux archives.':fl.microfilm?'Dans le tiroir du bas des archives, dans un carton de machine à écrire, tu trouves un petit appareil photo et trois rouleaux de microfilm. L\'un d\'eux contient le compte rendu de la réunion sur Grue.':fl.alerted?'Aux archives, une porte d\'armoire grince. Au bout du couloir, une lumière s\'allume puis s\'éteint. Quelqu\'un t\'a vu.':fl.dateChanged?'Le général repousse l\'opération d\'une semaine. Les plans de douze mille soldats finissent à la poubelle. Mais la taupe est toujours là.':'Quelque chose se met en place : Kaan rend ses documents aux archives chaque soir. Aux archives. À Sevim.'}

${fl.alerted?'':'Les pièces s\'assemblent dans ta tête. Le compte rendu est arrivé aux archives vingt minutes après la réunion. Un thé tiède a été laissé dans ton bureau. Kaan porte des lettres « pour la tante de Sevim ».'}

Demain, c'est vendredi. Kaan portera les lettres à la poste.`,
 ch:['Continuer']},
v1:{ti:'Vendredi',b:(st,fl)=>`${fl.arrestKaan?'Tu relâches Kaan et tu lui demandes une seule chose : faire comme si de rien n\'était. Il accepte ; ses mains tremblent.\n\n':''}Vendredi, 14 h 20. Kaan quitte le QG. Dans sa main, les lettres du général et une enveloppe de plus. Bleue, manuscrite : *« Mme Saniye, quartier de Yalı, n° 14. »*

Il se met à pleuvoir. Kaan entre à la poste. Tu es sur le trottoir d'en face.

${fl.alerted?'Mais Sevim n\'est pas venue travailler ce matin. Elle s\'est dite malade.':''}`,
 ch:['Arrange-toi avec le receveur et saisis l\'enveloppe avant l\'envoi.','Ne touche pas l\'enveloppe. Fais surveiller l\'adresse de Mme Saniye.','Arrête Kaan sur place et prends l\'enveloppe.']},
v2:{ti:'Madame Saniye',b:(st,fl)=>`${fl.letter?'Dans l\'enveloppe, une carte de vœux. Une fleur dessinée par un petit-enfant. Et collé à l\'intérieur du carton épais, un microfilm grand comme un ongle.':fl.watchAddr?'Le n° 14 du quartier de Yalı est une maison vide. Mais chaque vendredi soir, à la même heure, un homme vide sa boîte aux lettres. Avec une voiture immatriculée au nom de l\'attaché commercial de Vaskar.':'L\'enveloppe est partie. Tu l\'as manquée.'}

${fl.loud?'À la poste, Kaan crie : « Qu\'est-ce que vous faites, capitaine ? » Tout le monde l\'entend. La nouvelle sera au QG dans l\'heure.':''}

Quand tu rentres à ton bureau le soir, il y a un autre thé sur ta table. Froid, cette fois. Dessous, un mot plié :

*« Ceux qui ont tué Cemil continuent d'être promus. Qui protégez-vous, capitaine ? »*

Sevim Akın ne se cache plus.`,
 ch:['Apporte toutes les preuves au général.','Garde les preuves pour toi. Confronte d\'abord Sevim.']},
z1:{ti:'La dernière nuit',b:(st,fl)=>fl.alerted||fl.loud?`Sevim Akın n'est pas chez elle. Pas aux archives. Son téléphone est éteint.

L'équipe de Leyla capte quelque chose : un billet pour le train frontalier de 23 h 40, sous un faux nom.

Pluie sur la gare. Le train part dans dix minutes. Sur le quai, un sac à dos sur l'épaule, une vieille femme aux cheveux teints. Sevim.

Elle te voit. Elle ne fuit pas. Elle attend.`:`22 h. Une seule lampe est allumée aux archives.

Sevim Akın est assise à son bureau. Devant elle, deux verres de thé. Comme si elle t'attendait.

— Asseyez-vous, capitaine. Vous avez l'air fatigué.

Tu as ${st.kanit>=60?'assez de preuves : le microfilm, les lettres, les messages chiffrés.':'quelques preuves, mais elles risquent de ne pas suffire devant un tribunal.'}

— Ils connaissaient la pièce défectueuse de l'avion de Cemil. C'est moi qui ai archivé le rapport, capitaine. De mes propres mains. Puis le général qui l'avait signé a été promu. Vaskar ne m'a offert qu'une chose : qu'un jour, tout le monde entende le nom de ce général.

Porte de Fer commence demain à 5 h.`,
 ch:['Arrête-la.','Propose-lui un marché : elle enverra à Vaskar un dernier faux rapport.','Arrête Kaan. Toutes les lettres sont passées par ses mains.','Arrête Leyla Sarp. Son frère, les enveloppes…'],
 why:[null,'Tu n\'as pas assez de cartes en main pour ça','Tu sais maintenant que Kaan est innocent','Tu sais maintenant que Leyla est innocente']},
end_kapan:{b:(st,fl)=>`${fl.alerted||fl.loud?'Deux minutes avant le départ du train, les menottes se referment sur les poignets de Sevim. Elle ne résiste pas. « Vous êtes en retard, dit-elle, mais pas de beaucoup. »':'Sevim Akın se lève et tend les poignets. Elle n\'a pas touché à son thé.'}

À 5 h, Porte de Fer commence. Les divisions de Vaskar se sont préparées pour la mauvaise date ; leur ligne de défense est à moitié vide. Douze mille soldats atteignent leurs objectifs sans pertes.

En une semaine, le réseau du Jardinier s'effondre : la boîte aux lettres du quartier de Yalı, l'attaché commercial, deux intermédiaires.

Au procès de Sevim, autre chose éclate au grand jour : le dossier de l'accident d'entraînement d'il y a dix ans. La pièce défectueuse. La signature. Le procureur militaire rouvre le dossier.

En t'épinglant la décoration, le général Bilgin se penche à ton oreille :

— Vous avez attrapé la taupe, capitaine. Mais n'oublions pas ceux qui l'ont rendue ainsi.

*Grue est vengé. Et pour la première fois, la vérité est sortie des archives.*`},
end_cifte:{b:`Sevim fixe longtemps son thé. Puis elle prend une feuille et un stylo.

À 23 h 10, un dernier rapport du Jardinier part vers le renseignement de Vaskar : *« PORTE DE FER ANNULÉE. FORCES DÉPLACÉES VERS LE SUD. »*

À 5 h, l'attaque venue du nord prend Vaskar totalement au dépourvu. Trois divisions déplacées vers le sud sont mises hors de combat dans les deux premiers jours sans avoir tiré un coup de feu.

Comme convenu, Sevim envoie pendant des années à Vaskar les rapports que tu rédiges. En échange, le dossier de son mari est rouvert. Le général à la retraite qui l'avait signé est convoqué pour témoigner.

Un jour, tu passes aux archives. Sevim pose un verre de thé devant toi.

— Cette fois, ce n'est que du thé, capitaine, dit-elle. Elle ne sourit pas. Mais ses yeux, pour la première fois, ne sont pas fatigués.

*Attraper une taupe est une victoire. La retourner, c'est gagner une guerre.*`},
end_yanlis:{b:`En signant l'ordre d'arrestation, une voix intérieure te dit de t'arrêter. Tu ne l'écoutes pas.

À 5 h, Porte de Fer commence. Les divisions de Vaskar attendent exactement au bon endroit, à la bonne heure. La première vague subit de lourdes pertes. L'opération est stoppée le troisième jour.

Une semaine plus tard, le centre d'écoute intercepte un nouveau message :

*« JARDINIER : L'AUDITEUR A ARRÊTÉ LA MAUVAISE PERSONNE. ACTIVITÉ POURSUIVIE. »*

Une personne innocente a perdu sa carrière, peut-être sa vie. Toi, tu es relevé de tes fonctions.

En quittant le QG, tu passes devant les archives. Sevim est à la porte. Un plateau dans les mains.

— Bon voyage, capitaine. Vous partez sans boire un thé ?`},
end_kacis:{b:(st,fl)=>`${fl.alerted||fl.loud?'Sur le quai bondé, tu la perds de vue un instant. Le train démarre. Un visage à la fenêtre du dernier wagon.':'Tes preuves ne suffisent pas. Au matin, l\'avocat de Sevim obtient sa libération. L\'après-midi, sa porte est ouverte et la maison vide.'}

Trois jours plus tard, la télévision d'État de Vaskar diffuse une interview. Sevim Akın brandit devant la caméra le dossier de la mort de son mari et parle. Elle raconte tout.

Porte de Fer est repoussée d'un mois à cause du risque de fuite. La fenêtre d'opportunité se referme.

Mais une chose a changé : le dossier de l'accident d'entraînement d'il y a dix ans est désormais entre toutes les mains. Le parlement crée une commission d'enquête.

*La taupe s'est enfuie. Mais la question qu'elle a laissée est toujours là : qui protégions-nous ?*`},
end_yanik:{b:(st,fl)=>`${st.guven<=0?'Le général te convoque. Sur son bureau, un dossier : sur toi. Une plainte anonyme, de faux relevés bancaires, une correspondance avec Vaskar. Tout est inventé, tout est parfait.':'Un matin, ton badge ne fonctionne plus à l\'entrée. La sécurité te raccompagne dehors, poliment mais fermement.'}

La taupe t'a trouvé avant que tu ne la trouves. Et elle t'a abattu avec ta propre arme : le soupçon.

On te retire l'enquête. L'officier qui te remplace commence avec les notes que tu as laissées. Les notes passent par les archives.

Une semaine plus tard, une enveloppe arrive chez toi. Dedans, un sachet de thé et une seule ligne :

*« Bon courage, capitaine. — J. »*`}
}};
})();
