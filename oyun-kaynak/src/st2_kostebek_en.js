/* KÖSTEBEK · English layer (logic lives in st2_kostebek.js) */
(function(){
TALE_EN.kostebek={
meta:{ti:'The Mole',genre:'Espionage · Thriller',sub:'There is a traitor at headquarters. And they know who you are.',
 pitch:'Your most valuable agent has been killed; only five people knew the meeting place. In five days Operation Iron Gate begins, with twelve thousand soldiers. An indebted colonel, a secretive cryptographer, an eager aide, and a quiet clerk who brings everyone tea. Find the mole. But be careful: they are watching you too.',
 chapters:[{ti:'The Leak',sub:'Crane is dead'},{ti:'The Suspects',sub:'Everyone has a secret'},{ti:'The Bait',sub:'The canary trap'},{ti:'The Hunt',sub:'Friday\'s post'},{ti:'Iron Gate',sub:'The last night'}],
 statDefs:[['kanit','Evidence','var(--acc)'],['gizlilik','Cover','var(--blue)'],['guven','Trust','var(--green)']]},
medal:'Shadow Hunter Order',
end:{kapan:'The Trap',cifte:'Double Game',yanlis:'The Wrong Person',kacis:'The Escape',yanik:'Burned'},
scenes:{
k1:{ti:'Crane',b:`Your phone rings at 04:10.

— Crane is dead.

*Crane* was your most valuable agent inside Vaskar. Last night at 21:00 a secret meeting was held at Northern Army Headquarters, and Crane's next meeting place was discussed. At midnight Crane was found at exactly that spot, with a bullet in the head.

In the morning *General Orhan Bilgin* calls you to his office. He locks the door himself.

— There were four people in that room, Captain. Plus the clerk who took the minutes to the archive. One of them works for the enemy. In five days *Iron Gate* begins. Twelve thousand soldiers. If the plan leaks…

He doesn't finish the sentence.

— You have five days. Nobody will know who you are. Officially, you're here for an audit.`,
 ch:['Ask for the meeting minutes and the archive records.','Quietly pull everyone\'s phone and entry logs.','"Sir, nobody but you must know about this. Not even your aide."']},
k2:{ti:'The Auditor',b:(st,fl)=>`${fl.logs?'The logs are interesting: Colonel Erim made a long out-of-town call at midnight.\n\n':''}${fl.minutes?'Reading the minutes, one detail catches your eye: the archive copy was received only twenty minutes after the meeting.\n\n':''}At the noon meeting you are introduced as an auditor. There are four people at the table:

*Colonel Nevzat Erim*, head of operations. He talks loudly and keeps checking his watch.

*Major Leyla Sarp*, cryptographer. She never smiles. She looks at you once, for a long time, and goes back to her notes.

*Lieutenant Kaan Demir*, the general's aide. Twenty-six, eager, pouring coffee for everyone.

And by the door, holding a tray of tea, *Sevim Akın*. Archive clerk, twenty-two years here. The kind of person nobody notices.

Whom will you watch closely first?`,
 ch:['Colonel Erim. Something is worrying him.','Major Sarp. There was something in the way she looked at you.','Lieutenant Demir. He has access to everything the general has.']},
k3:{ti:'First Lead',b:(st,fl)=>`${fl.watch==='nevzat'?'At lunch Colonel Erim goes down to the car park and talks on the phone in his car. The window is ajar. "I told you you\'ll get your money on Friday! Stay away from my family!" he shouts.\n\nHe owes someone. A lot.':fl.watch==='leyla'?'At 20:00 Major Sarp leaves headquarters and walks instead of taking the bus. At the café opposite the station she meets a man. An envelope changes hands on the table.\n\nYou can\'t see the man\'s face.':'Every Friday afternoon Lieutenant Demir goes into town. He stops at the post office and mails the general\'s personal letters. This Friday he has an extra envelope; the handwriting isn\'t his.\n\nThe postal clerk knows him; they joke together.'}

When you get back to headquarters you run into Sevim at your office door. Smiling, she hands you a glass of tea.

— You look tired, Captain. I bring it to everyone, so I thought I'd bring you one too.`,
 ch:['Open a file on the person you followed.','Chat with Sevim for a while. Archivists know everything.','Give nothing away to anyone. Keep watching.']},
k4:{ti:'Night Visitor',b:(st,fl)=>`${fl.teaTalk?'Sevim talks about her late husband; he was a pilot who crashed on a training flight ten years ago. "They knew about the faulty part," she says, her voice calm. "Nobody was ever tried." Then she changes the subject.\n\n':''}At midnight you return to your office. Something is wrong.

The order of the files has changed. Only slightly; so little that no one would notice. The dial of your safe has been turned two notches to the right of where you left it.

Someone searched this place.

On the corner of the desk sits a glass of tea. Still warm.`,
 ch:['Set a hidden dust trap and a camera in your office.','Report it to the general at once.','Act as if you noticed nothing.']},
k5:{ti:'The Gardener',b:(st,fl)=>`07:00. Major Sarp calls you to the listening centre. Her face is even paler than usual.

— Last night we decrypted a Vaskar intelligence message. I want you to read it.

She hands you the paper:

*"SOURCE GARDENER REPORTS: COUNTER-INTELLIGENCE HAS ASSIGNED A CAPTAIN. DISGUISED AS AN AUDITOR. SOURCE NOT IN DANGER. IRON GATE DOCUMENTS FRIDAY."*

The paper grows heavy in your hand.

The mole knows who you are. They knew before you arrived.

Leyla lowers her voice:

— Only you and I have seen this message, Captain. For now.`,
 ch:['Continue']},
m1:{ti:'The Colonel',b:(st,fl)=>`You hold the first interview with Colonel Erim. Under the pretext of the audit.

Five minutes in, he explodes:

— Are you interrogating me? I've served thirty years!

${fl.watch==='nevzat'||fl.logs?'You have his phone call. Debt. Threats. A perfect motive for a mole.':'He\'s hiding something. But what?'}`,
 ch:['Throw his debt in his face. Put pressure on him.','Quietly go through his bank records.','Let him be. It could all be theatre.']},
m2:{ti:'The Cryptographer',b:(st,fl)=>`${fl.nevzatClear?'Colonel Erim owes a loan shark. Gambling. Shameful, but not treason. The loan shark has no link to the enemy. And on the night of the Crane meeting the colonel was at the hospital, at his daughter\'s bedside.\n\n':''}Next is Major Sarp. She agrees to come to the interview, but after the first question she puts up a wall.

There is a line in her file: her brother emigrated to Vaskar ten years ago. ${fl.watch==='leyla'?'And you saw her take an envelope.':''}

— Where I spend my evenings is none of your business, Captain.`,
 ch:['Follow her tonight.','Ask the general about her. If anyone knows something, it\'s him.','Have her detained right away. Her brother is there, there are envelopes.']},
m3:{ti:'Tea and Post',b:(st,fl)=>`${fl.leylaClear?'The general is silent for a long time, then admits it: with his knowledge, Leyla Sarp is turning a Vaskar agent to our side. Codename "Swan". The envelopes are for Swan. "Touch her and you burn a year\'s work."\n\n':fl.followLeyla?'At night Leyla meets the same man at the station. The envelope changes hands again. But as the man leaves, he shakes Leyla\'s hand, starts to salute and stops himself at the last moment. A strange sort of mole.\n\n':fl.arrestLeyla?'Leyla is taken into custody without a word. The listening centre is left without its chief.\n\n':''}Your interview with Kaan is short. Eager, helpful, and a bit of a show-off:

— The general trusts me with everything, Captain. I even post his personal letters. Sometimes Sevim gives me her letters too, for her aunt. Old lady, doesn't understand the internet.

As you leave the room, Sevim is in the corridor. A tray of tea in her hands. She smiles at Kaan as if he were her son.

Something starts turning in your head. The time the minutes reached the archive. The warm tea in your office. The envelopes Kaan carries.`,
 ch:['Request Sevim Akın\'s personnel file.','Watch Kaan closely. The letters are in his hands.','Look into Leyla\'s brother.'],
 why:[null,null,'You now know why Leyla is clean']},
y1:{ti:'Canary Trap',b:(st,fl)=>`${fl.arrestLeyla?'While Leyla is in custody, the listening centre picks up a new message: "GARDENER: AUDITOR HAD SARP DETAINED. HE IS MAKING MISTAKES." The mole is still inside. And mocking you. Leyla is released. The way the general looks at you changes.\n\n':''}${fl.sevimFile?'Sevim Akın\'s file: her husband, Captain Cemil Akın, died ten years ago on a training flight. The inquiry was closed as "pilot error". That year Sevim filed three petitions. None was answered.\n\n':''}You decide to use a classic method: *the canary trap.*

You will prepare a fake document containing Iron Gate's start date. Each suspect will get a copy with a different date. Whichever date reaches the enemy will tell you who the mole is.

Colonel Erim: 12 March. Major Sarp: 14 March. Lieutenant Demir: 16 March.

But all the documents will go through the archive first.`,
 ch:['Put a separate copy in the archive too: 18 March.','Keep it to the three officers. The archive just carries paper.','Skip the trap. Give out the real date and watch who panics.'],
 why:['You have no reason to suspect the archive',null,null]},
y2:{ti:'Forty-Eight Hours',b:(st,fl)=>`${fl.trap?'At night your camera records something: a silhouette entering your office. The face can\'t be seen, but it is holding a tray.\n\n':''}You wait two days. No sleep.

On the third night Leyla calls you to the listening centre. In her hand, a freshly decrypted message:

${fl.noTrap?'"GARDENER: IRON GATE REAL DATE CONFIRMED."\n\nThe mole sent the real date. And you don\'t know who sent it. The operation is now in danger.':fl.archiveCopy?'"GARDENER: IRON GATE 18 MARCH."\n\n*Eighteen.* The archive\'s copy.':'"GARDENER: IRON GATE 16 MARCH."\n\n*Sixteen.* Lieutenant Kaan Demir\'s copy.'}`,
 ch:['Detain Kaan immediately.','Touch no one. Follow it to the source.','Go to the general and ask him to change the operation date.','Search the archive secretly at night.']},
y3:{ti:'The Truth',b:(st,fl)=>`${fl.arrestKaan?'Kaan is crying in the interrogation room. "I didn\'t do anything! I only carried letters!" He swears he never gave the document to anyone. The copy on his desk, he says, he returns to the archive every evening.\n\nEvery evening. To the archive.':fl.microfilm?'In the bottom drawer of the archive, inside a typewriter box, you find a small camera and three rolls of microfilm. One of them holds the minutes of the Crane meeting.':fl.alerted?'In the archive a filing cabinet door creaks. At the end of the corridor a light comes on and goes off. Someone saw you.':fl.dateChanged?'The general postpones the operation by a week. Twelve thousand soldiers\' plans go in the bin. But the mole is still inside.':'Something falls into place: Kaan returns his documents to the archive every evening. To the archive. To Sevim.'}

${fl.alerted?'':'The pieces come together in your head. The minutes reached the archive twenty minutes after the meeting. A warm tea was left in your office. Kaan carries letters "for Sevim\'s aunt".'}

Tomorrow is Friday. Kaan will take the letters to the post office.`,
 ch:['Continue']},
v1:{ti:'Friday',b:(st,fl)=>`${fl.arrestKaan?'You release Kaan and ask him one thing: to act as if everything is normal. He agrees; his hands are shaking.\n\n':''}Friday, 14:20. Kaan leaves headquarters. In his hand, the general's letters and one more envelope. Blue, handwritten: *"Mrs Saniye, Yalı District, No. 14."*

It starts to rain. Kaan goes into the post office. You are on the opposite pavement.

${fl.alerted?'But Sevim didn\'t come to work this morning. She called in sick.':''}`,
 ch:['Make a deal with the postmaster and seize the envelope before it is sent.','Don\'t touch the envelope. Put Mrs Saniye\'s address under watch.','Stop Kaan right there and take the envelope.']},
v2:{ti:'Mrs Saniye',b:(st,fl)=>`${fl.letter?'Inside the envelope is a holiday card. A flower drawn by a grandchild. And glued inside the thick card, a microfilm the size of a fingernail.':fl.watchAddr?'Yalı District No. 14 is an empty house. But every Friday evening, at the same time, its letterbox is emptied by a man. In a car registered to the Vaskar trade attaché.':'The envelope was posted. You missed it.'}

${fl.loud?'In the post office Kaan shouts, "What are you doing, Captain?" Everyone around hears it. The news will reach headquarters within the hour.':''}

When you get back to your office in the evening, there is another tea on your desk. Cold this time. Under it, a folded note:

*"The men who killed Cemil are still being promoted. Whom are you protecting, Captain?"*

Sevim Akın is no longer hiding.`,
 ch:['Take all the evidence to the general.','Keep the evidence to yourself. Face Sevim first.']},
z1:{ti:'The Last Night',b:(st,fl)=>fl.alerted||fl.loud?`Sevim Akın isn't at home. Not in the archive. Her phone is off.

Leyla's team picks something up: a ticket for the 23:40 border train, under a false name.

Rain at the station. The train leaves in ten minutes. On the platform, with a backpack, an old woman with dyed hair. Sevim.

She sees you. She doesn't run. She just waits.`:`22:00. A single lamp is on in the archive.

Sevim Akın is sitting at her desk. In front of her, two glasses of tea. As if she had been expecting you.

— Sit down, Captain. You look tired.

You have ${st.kanit>=60?'enough evidence: the microfilm, the letters, the encrypted messages.':'some evidence, but it may not be enough in court.'}

— They knew about the faulty part in Cemil's plane. I filed the report, Captain. With my own hands. Then the general who signed it got promoted. Vaskar offered me only one thing: that one day everyone would hear that general's name.

Iron Gate begins tomorrow at 05:00.`,
 ch:['Arrest her.','Offer her a deal: she will send Vaskar one last false report.','Arrest Kaan. Every letter passed through his hands.','Arrest Leyla Sarp. Her brother, the envelopes…'],
 why:[null,'You don\'t have enough leverage to do that','You now know Kaan is innocent','You now know Leyla is innocent']},
end_kapan:{b:(st,fl)=>`${fl.alerted||fl.loud?'Two minutes before the train leaves, handcuffs close on Sevim\'s wrists. She doesn\'t resist. "You\'re late," she says, "but not by much."':'Sevim Akın stands up and holds out her wrists. She hasn\'t touched her tea.'}

At 05:00 Iron Gate begins. The Vaskar divisions have prepared for the wrong date; their defensive line is half empty. Twelve thousand soldiers reach their objectives without losses.

Within a week the Gardener's network collapses: the letterbox in Yalı District, the trade attaché, two couriers.

At Sevim's trial something else comes out: the training accident file from ten years ago. The faulty part. The signature. The military prosecutor reopens the file.

As General Bilgin pins the order on your chest, he leans to your ear:

— You caught the mole, Captain. But let's not forget the ones who made her what she became.

*Crane has been avenged. And for the first time, the truth has left the archive.*`},
end_cifte:{b:`Sevim stares at her tea for a long time. Then she picks up paper and pen.

At 23:10 one last report goes from the Gardener to Vaskar intelligence: *"IRON GATE CANCELLED. FORCES SHIFTING SOUTH."*

At 05:00 the attack from the north catches Vaskar completely unprepared. Three divisions moved south are taken out of the fight in the first two days without firing a shot.

As agreed, Sevim spends years sending Vaskar the reports you write. In return, her husband's file is reopened. The retired general who signed it is summoned to testify.

One day you drop by the archive. Sevim puts a glass of tea in front of you.

— This time it's just tea, Captain, she says. She doesn't smile. But her eyes, for the first time, aren't tired.

*Catching a mole is a victory. Turning one is winning a war.*`},
end_yanlis:{b:`As you sign the detention order, a voice inside tells you to stop. You don't listen.

At 05:00 Iron Gate begins. The Vaskar divisions are waiting at exactly the right spot, at exactly the right hour. The first wave takes heavy losses. The operation is halted on the third day.

A week later the listening centre picks up a new message:

*"GARDENER: AUDITOR ARRESTED THE WRONG PERSON. ACTIVITY CONTINUES."*

An innocent person lost their career, maybe their life. You are removed from duty.

As you leave headquarters you pass the archive. Sevim is at the door. A tray in her hands.

— Have a safe journey, Captain. Leaving without a glass of tea?`},
end_kacis:{b:(st,fl)=>`${fl.alerted||fl.loud?'On the crowded platform you lose sight of her for a moment. The train pulls out. A face at the window of the last carriage.':'Your evidence isn\'t enough. In the morning Sevim\'s lawyer has her released. By afternoon her front door is open and the house is empty.'}

Three days later an interview airs on Vaskar state television. Sevim Akın holds her husband's death file up to the camera and talks. She tells everything.

Iron Gate is postponed a month because of the leak risk. The window of opportunity closes.

But one thing has changed: the training accident file from ten years ago is now in everyone's hands. Parliament sets up a commission of inquiry.

*The mole escaped. But the question she left behind is still here: whom were we protecting?*`},
end_yanik:{b:(st,fl)=>`${st.guven<=0?'The general calls you to his office. On his desk is a file: about you. An anonymous complaint, forged bank records, correspondence with Vaskar. All fabricated, all flawless.':'One morning your ID doesn\'t work at the gate. Security escorts you out, politely but firmly.'}

The mole found you before you found them. And shot you with your own weapon: suspicion.

You are taken off the investigation. The officer who replaces you starts work with the notes you left. The notes go through the archive.

A week later an envelope arrives at your home. Inside, a tea bag and a single line:

*"Good luck, Captain. — G."*`}
}};
})();
