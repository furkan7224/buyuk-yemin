/* SON HÜCRE · English layer (logic lives in st2_teror.js) */
(function(){
TALE_EN.teror={
meta:{ti:'The Last Cell',genre:'Counter-terrorism · Thriller',sub:'Three days until the holiday morning. A cell is targeting the square.',
 pitch:'Explosive material was stolen from a depot, and a one-line message was intercepted: "Holiday morning, in the square." You command the joint operations center in Karaşehir. You have an informant, a deceived nineteen-year-old, and someone on the inside who is leaking information. You have seventy-two hours to find the cell. And you will decide whom to save and whom to trust.',
 chapters:[{ti:'The Tip',sub:'Holiday morning, in the square'},{ti:'The Cell',sub:'The old mill blocks'},{ti:'The Leak',sub:'One of us'},{ti:'04:00',sub:'Night operation'},{ti:'Holiday morning',sub:'The square'}],
 statDefs:[['iz','Intelligence','var(--blue)'],['halk','Public trust','var(--acc)'],['tim','Team cohesion','var(--green)']]},
medal:'Counter-Terrorism Distinguished Service Medal',
end:{onlendi:'Holiday Morning',emre:'A Lost Boy',kacti:'The Doctor Escaped',saldiri:'Black Morning',ifsa:'Exposed'},
scenes:{
t1:{ti:'The Tip',b:`05:30. The phone rings. Inspector Selin Aydın, police intelligence:

— Colonel, last night explosive material was stolen from a construction depot in the industrial zone. The camera footage has been wiped. And there's this: a message we intercepted two hours ago. One sentence: *"Holiday morning, in the square."*

The holiday is three days away. The ceremony will be held in Republic Square: officials, the band, schools, thousands of families.

You command the Karaşehir Joint Operations Center. Gendarmerie special operations, police intelligence and the prosecutor's office all meet at your desk.

Half an hour later you're at the center. The city map on the wall screen, cold tea on the table.

— What do we do? Selin asks.`,
 ch:['Raise the threat level openly. Warn the public.','A quiet investigation. This stays in this room.','Reach our old informant, the Cousin.']},
t2:{ti:'A face',b:(st,fl)=>`${fl.public?'The governor\'s statement leads the noon news. Karaşehir is uneasy; schools are texting parents. But Selin looks grim: "Now they know that we know."\n\n':fl.kuzen?'The Cousin picks up on the third ring. "Tonight, the usual place," he says, and hangs up.\n\n':''}In the afternoon the tech team recovers part of the wiped footage. One of the two people leaving the depot is clearly visible: young, thin, hooded.

Facial recognition takes two minutes. *Emre Yıldız.* Nineteen. From the Yeşiltepe neighborhood. Dropped out of university in his first year.

Selin opens another file:

— Two months ago his mother, Nermin Hanım, filed a missing-person report. She said, "My son made new friends, then he disappeared." Nobody followed it up.`,
 ch:['Talk to his mother.','Raid the family home at dawn.','Pull Emre\'s old phone records.']},
t3:{ti:'The Cousin',b:(st,fl)=>`${fl.mother?'Nermin Hanım\'s home is small and spotless. On the wall, Emre\'s high school graduation photo. She looks at you for a long time: "My son is not a bad person. They deceived him. Please don\'t kill him." As you leave, she gives you Emre\'s old phone number.\n\n':fl.homeRaid?'At dawn the door is broken in. The house is empty except for Nermin Hanım and her little daughter. The woman screams; neighbors appear at their windows. An hour later the video of the raid is online: "They raided an old woman\'s home."\n\n':'Emre\'s old records are interesting: for the last two months he kept calling the same number. It\'s switched off now, but the last signal came from around the old textile mill.\n\n'}Midnight. Behind the old bus station, a closed tea house. ${fl.kuzen?'The Cousin is waiting for you.':'The Cousin called you himself. He\'s waiting.'}

He was once a member of the group; he left years ago and has passed on information now and then ever since. His hands are shaking, his cigarette has gone out.

— They call him the Doctor, he says. Not a real doctor, but he says he heals everyone. A four-man cell. One is a kid, newly joined, supposed to be the driver. They're in one of the blocks behind the old mill.

He tries to light his cigarette and fails.

— If they find out I told you, they'll kill me, Colonel. What will you give me?`,
 ch:['Promise him full protection.','Give him money, but no protection.','Tell him he\'ll be arrested if he doesn\'t talk.']},
u1:{ti:'The old mill',b:(st,fl)=>`${fl.threat?'The Cousin talks out of fear, but not everything. He won\'t name the block; he only says "behind the mill". The team goes door to door for two days.\n\n':''}The workers' blocks behind the old textile mill. Half empty, the other half rented by elderly tenants. Plainclothes teams settle on the roof of the building opposite.

At noon on the second day Selin grabs the radio:

— Target sighted. Block C, third floor. Emre went down to the shop. Bread, water, cigarettes. Alone.

Late in the afternoon a grey sedan pulls up in front of the block. The man who gets out is in his forties, glasses, carrying a doctor's bag. He goes up the stairs quickly and leaves twenty minutes later.

— The Doctor, says Selin. Two days to the holiday.

Captain Burak Yalçın, commander of the special operations team, on the radio:

— My team is ready, Colonel. Say the word and we go in tonight.`,
 ch:['Ask the prosecutor for a wiretap warrant.','Have the Doctor\'s car followed.','Quietly grab Emre when he goes to the shop.']},
u2:{ti:'The plan',b:(st,fl)=>`${fl.tap?'The warrant comes through at midnight. Towards morning, the Doctor\'s voice on the recording: "The minibus is ready. Holiday morning at nine, as the band enters the square. The kid drives."':fl.follow?'The grey sedan drives to the industrial zone on the other side of the city and enters a garage. Before the door closes, the team sees inside: a white minibus and crates beside it.':fl.burned?'At the third junction the Doctor spots the tail. His car is found abandoned in a shopping mall car park. The cell goes silent. Selin grits her teeth: "They\'re preparing something, and now we\'re blind."':fl.grabbed?'Emre is in the interrogation room. Hands clamped between his knees, shaking. For a long time he says nothing. Then he whispers: "The minibus is in the garage in the industrial zone. The Doctor was going to make me the driver. Holiday morning. I, I didn\'t know what I\'d be carrying."':'Emre spots the team at the shop door, drops the bread and runs into a side street. Ten minutes later the lights in Block C go out. The cell knows everything now.'}

That night there's a meeting at the governor's office. The governor, the police chief, the garrison commander. They all look at you.

— Colonel, says the governor. Will the ceremony go ahead?`,
 ch:['Have the ceremony cancelled.','The ceremony goes on. Secure the square quietly.','Quietly move the ceremony to another square.']},
v1:{ti:'The leak',b:(st,fl)=>`${fl.cancel?'The cancellation is announced in the morning. Social media erupts: "We bowed to terror!" The opposition and the government both blame you.\n\n':''}06:00. A message arrives from the Cousin's number. But it's not the Cousin writing: it's a photo. ${fl.protect?'The door of the Cousin\'s safe house. The door is open, the house empty, no Cousin. Half an hour later the Cousin himself calls, out of breath: "They came for me. I got out through the back window. There\'s someone among you, Colonel. They knew an address I never told anyone."':'The Cousin, in a hospital bed, his face black and blue. Beneath it, one sentence: "This is what happens to informants."'}

Selin closes the door and lowers her voice:

— Five people knew where the Cousin was. Someone is leaking. I suspect Deputy Inspector Okan; three times in the last two weeks he stayed for night shifts and didn't log them. But I have no proof.

Burak shrugs:

— It's no one on my team. I'm sure of that.`,
 ch:['Shrink the team. Only Selin and Burak know the plan.','Feed Okan false information and catch the leak.','Put everyone under internal investigation.']},
v2:{ti:'A call in the night',b:(st,fl)=>`${fl.moleFound?'Within two hours the false information turns up on the group\'s channel. Okan is detained in a car park that night; his phone holds messages with the Doctor. The leak is sealed.\n\n':fl.moleWarned?'Okan must have sensed the trap; the false information goes nowhere. The next day he calls in sick and vanishes.\n\n':fl.probe?'The internal investigation paralyzes the center. Nobody trusts anybody; two inspectors ask for a transfer.\n\n':''}${fl.grabbed?'At two in the morning Emre asks for you from the holding cell. His eyes are red.\n\n— The Doctor will call me, he says. If I don\'t answer he\'ll get suspicious. If I do... I can bring him somewhere. To the garage. He\'ll come. He trusts me.\n\nSelin leans to your ear: "What if he\'s leading us into a trap?"':fl.mother?'At two in the morning your phone rings. Nermin Hanım is crying:\n\n— Emre called. From a hidden number. He said "Mom, forgive me." Then he went quiet. He sounded so scared. He said he\'d call again. What should I do? What do I tell him?':fl.phone?'At two in the morning the tech team calls: a new line linked to Emre\'s old number went live for one minute. It called his mother\'s home. The signal came from the old mill.':'At two in the morning nothing happens. Only the hum of the screens in the center. One day to the holiday.'}`,
 ch:['Use Emre as bait: have him call the Doctor to the garage.','Let his mother persuade him to surrender.','Trace the call and prepare a night raid.','Keep Emre under protection and prepare the raid.']},
w1:{ti:'04:00',b:(st,fl)=>`${fl.docTrap?'Emre answers the phone. His voice doesn\'t even shake: "Brother, there\'s a problem with the minibus, can you come to the garage?" A short silence. Then: "I\'m coming." A garage in the industrial zone, 04:00.':fl.docWarned?'Emre answers, but the Doctor falls silent after the first sentence. Then the line goes dead. He knows. The team still heads for Block C; either they\'re there, or long gone.':fl.emreTurn?'Towards morning Nermin Hanım calls: "Emre will surrender. But only to you. He\'ll come out the back door of the block at four." Selin takes a deep breath.':'The tech team confirms the signal: Block C, third floor. Four people inside. The thermal camera also shows an elderly couple in the flat next door.'}

03:40. Burak's team waits in armored vehicles, engines off. The streetlights have been cut. It starts to rain.

Burak on the radio:

— Colonel, my team is in position. Awaiting your order.

${fl.burned||fl.grabFail?'Selin adds: "As careful as they are, they may have rigged the door."\n\n':''}Five hours to the holiday morning.`,
 ch:['Go in now with Burak\'s team.','Wait for the Doctor to arrive.','Evacuate the neighboring flats first, then go in.']},
w2:{ti:'Morning',b:(st,fl)=>{const doc=terorDoc71(fl),em=terorEmre71(fl),out=terorOut71(fl);
 return `${fl.raidBad?'A trap rigged on the door goes off. Two special operations officers are wounded. The firefight lasts twenty minutes.':fl.docMissed?'Hours pass. The Doctor doesn\'t come. When you go in at six, the flat is empty: they left by the back stairs. Only a map and a holiday program remain.':'The team opens the door in ten seconds. Nobody manages to reach a weapon.'}

${doc?'*The Doctor is captured.* As he\'s cuffed, he straightens his glasses and looks into the camera: "You caught a cell. You can\'t catch ideas."':'*The Doctor escaped.* Cameras last show him at the door of an intercity bus.'}

${em==='safe'?'Emre is safe. In the same room as his mother, wrapped in a blanket. They don\'t talk; they just hold hands.':em==='dead'?'Emre was killed in the firefight. He was nineteen. The only thing found on him was a photo in his pocket: his mother and his little sister.':em==='arrested'?'Emre is in custody. He\'s crying, repeating the same thing over and over: "I was only going to be the driver."':'Emre is gone too. The Doctor took him along.'}

${out?'But the minibus in the garage is gone as well. Selin\'s voice cracks: "The minibus is on the road, Colonel. The holiday morning is here."':'The garage in the industrial zone has been raided. The white minibus and the crates are seized. The road to the square is closed.'}`},
 ch:['Continue']},
x1:{ti:'Holiday morning',b:(st,fl)=>{const out=terorOut71(fl);
 return `08:30. ${fl.cancel?'The square is empty; the ceremony was cancelled. But on the main avenue thousands of people have gathered on their own and are marching with flags.':fl.moved?'The ceremony was moved to Castle Square at the last minute. People are confused, but they\'re there.':'Republic Square is packed. The band is getting ready; schoolchildren stand in rows holding flags.'}

${out?'Traffic cameras fill the center\'s big screen. Selin shouts:\n\n— Got it! White minibus, coming off the ring road toward the square. Four minutes!\n\nBurak\'s team is at the checkpoint. Snipers on the rooftops.':'The screens are calm. Reports from the checkpoints are one word: "Clear."\n\nThe band strikes up its first march. For the first time, Selin leans back in her chair.'}`},
 ch:['Stop the minibus at the checkpoint.','Evacuate the square immediately.','Divert the minibus to an empty street; snipers wait.','Go to the ceremony.']},
end_onlendi:{b:(st,fl)=>`When the band finishes its march, applause breaks out across the square. Nobody knows why they clap for so long. You do.

Three weeks later the Doctor is in court. The cell's connections unravel one by one; operations follow in two more cities.${fl.moleFound?' Okan\'s trial begins the same day.':''}

Emre benefits from the law for those who leave such groups. The court requires him to finish his education. A year later a letter arrives:

*"Colonel, I've gone back to university. My mother prays for you every evening. So do I. You could have killed me. You didn't."*

You have the letter framed and hang it on the wall of your office at the center. Selin smiles at it every time she walks by.

*You stopped an attack. And you won a life back.*`},
end_emre:{b:`The ceremony goes off without a hitch. The evening news reports "a major attack prevented". The governor congratulates you; a plaque arrives from the ministry.

The Doctor is in court. The cell has been dismantled.

But in a house in Yeşiltepe, the curtains are closed. Few people come to Emre's funeral. The neighborhood is silent; nobody knows what to say.

A week later Nermin Hanım comes to the center. She doesn't shout, she doesn't cry. She just leaves a photo on your desk: a boy smiling at his high school graduation.

— They were the ones who deceived him first, she says. But the last bullet was yours. Know that.

You put the photo in your drawer. You can't throw it away.

*You stopped the attack. But you were too late to save someone.*`},
end_kacti:{b:(st,fl)=>`The ceremony goes off without a hitch. The square is full of flags. Nobody knows how close it came.

But the Doctor is gone. A month later a camera at a border gate catches him with a fake passport. By the time the photo reaches the center, he's long across.

${terorEmre71(fl)==='safe'?'Emre gives a statement. He lays out the Doctor\'s whole network; cells in two more provinces are dismantled.':terorEmre71(fl)==='lost'?'Emre went with him. Every night Nermin Hanım waits at her door.':'The rest of the cell was caught.'}

The Doctor's photo hangs on the center's wall in a red frame. You look at it every morning.

One day Selin comes over:

— He'll come back one day, she says. And on that day, we'll be here too.

*You saved this morning. But the war isn't over.*`},
end_saldiri:{b:`08:56. The minibus smashes through the checkpoint. The snipers open fire; the vehicle hits a wall a hundred meters short of the square.

The explosion shakes the main avenue. The square is spared. But a bus stop on the avenue is not.

Until evening the TV channels show the same images. Queues to give blood outside the hospitals.

A week later an inquiry begins. The press debates every decision you made. The ones you got right, and the ones you got wrong.

Selin puts her resignation letter on your desk. You tear it up.

— We're not done yet, you say. Your voice doesn't convince even you.

*You tried to do everything right. But the enemy only had to be lucky once.*`},
end_ifsa:{b:`The morning papers' headline is your name.

The Cousin's identity, raid footage, internal messages. All of it hits the internet overnight. The public is angry, the politicians angrier. Everyone wants someone to blame.

At noon the governor removes you from duty. The operation is handed to another team; it will take them three days just to read the file.

On the holiday morning you sit at home in front of the TV. The ceremony is live. With every passing minute your hands sweat more.

Nothing happens. Maybe the Doctor is just waiting.

*In a terror investigation, trust is as valuable as evidence. Yours ran out.*`}
}};
})();
