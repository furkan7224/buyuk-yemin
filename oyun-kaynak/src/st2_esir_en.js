/* ESİR · English layer (logic lives in st2_esir.js) */
(function(){
TALE_EN.esir={
meta:{ti:'Captive',genre:'Survival · Escape',sub:'Someone sold you out. And they are very close.',
 pitch:'Your team walks into a trap on a night recon and is taken prisoner. The interrogator knows your names, your families, your route. The pilot who helps you in the cell knows too much. A drainage canal, four minutes of darkness and an ice-cold river. You decide whom to trust.',
 chapters:[{ti:'Ambush',sub:'An empty convoy and a known call sign'},{ti:'Interrogation',sub:'Rehn\'s polite questions'},{ti:'The Plan',sub:'Four minutes of darkness'},{ti:'Escape',sub:'The canal and the searchlights'},{ti:'Black Water',sub:'The last hundred metres'}],
 statDefs:[['saglik','Health','var(--green)'],['moral','Morale','var(--acc)'],['bag','Team bond','var(--blue)']]},
medal:'Iron Will Medal',
end:{eve:'Homecoming',bedel:'The Price',kirli:'Dirty Freedom',anlasma:'Rehn\'s Offer',karanlik:'Darkness'},
scenes:{
p1:{ti:'02:40',b:`You are at the foot of Eagle Ridge. The border is six hundred metres away, and the night is so quiet you can hear yourself breathe.

The job is simple: watch the valley beyond the ridge, count the vehicles, be back before dawn. Engaging is strictly forbidden.

Two men are behind you. *Corporal Selim Kara* has sixteen years in uniform; he carries a drawing by his daughter Elif in his pocket. *Private Mert Aydın* is twenty, the radio operator, and this is his first night mission.

Selim leans in and whispers:

— Sarge, the birds have gone quiet. They always sing at this hour.

There are two ways forward. The creek bed is hidden but slow. The ridge path is fast, but you will be exposed in the moonlight.`,
 ch:['Move up the creek bed. Slow but invisible.','Take the ridge path. Get there early, get back early.','Trust Selim\'s instinct: wait ten minutes and listen.']},
p2:{ti:'Empty Convoy',b:(st,fl)=>`${fl.waited?'For ten minutes nothing moves. Then an engine starts in the distance. Selim nods: he was right.\n\n':''}When you reach the observation point there are twelve trucks in the valley. Engines running, headlights on.

But through the binoculars you notice something strange: the cargo beds are empty. No one is in the cabs. It is as if the trucks were lined up there to be seen.

Mert's face is white. Holding his headset, he whispers:

— Sir… someone spoke on our frequency. They said our call sign. *Eagle-3.* They know who we are.

This is bait. And they know you are here.`,
 ch:['Pull back now. Don\'t touch anything, just go.','Send HQ a short warning: "The route has leaked."','Photograph the trucks for evidence.']},
p3:{ti:'Light',b:(st,fl)=>`${fl.warned?'Your warning reaches HQ. Just as the "Copy" comes back, the sky turns white.':fl.photo?'As you take the last frame, a light hits your face. Not your flash. Their flare.':'You have barely taken ten steps when the sky turns white.'}

Three flares rise at once and night becomes day. ${fl.route==='dere'?'You are in the water of the creek bed; your boots are heavy and you cannot run.':fl.route==='sirt'?'You are on top of the ridge; there is not a single rock to hide behind.':'You are at the foot of the rocks; your wait has bought you a few metres of cover.'}

A machine gun opens up on the left. The rounds pass over your heads. They are not shooting to hit, they are shooting to pin you down.

*They want you alive.*

Selim grabs his shoulder: a bullet grazed him. Mert is flat on the ground, the radio pressed to his chest. You have three seconds.`,
 ch:['Send both of them to the rocks and hold the enemy off with your fire.','Crawl to the rocks together.','Drop your rifle and raise your hands. Dying here means nothing.']},
p4:{ti:'The Hood',b:(st,fl)=>`${fl.surrender?'The moment you raise your hands the firing stops. As if they had been waiting for it.':fl.covered?'You fire until your magazine is empty. Selim and Mert reach the rocks, but they are behind the rocks too. Someone smashes a rifle butt into your temple.':'You reach the rocks, but a team with dogs is waiting behind them. There is nowhere to run.'}

More than twenty soldiers. Dogs. Night vision. This was not a random patrol. This was a trap weeks in the making.

They pull a rough sack over your head. You are thrown into the back of a truck. Next to you is Selim's rasping breath. ${fl.mertHurt?'Mert has been shot in the leg and is groaning through clenched teeth.':'Mert is shaking but doesn\'t make a sound.'}

The truck moves off. You have only one thing left: time. This will be a long ride.`,
 ch:['Whisper to Mert: "Whatever they ask, only give your name."','Count the truck\'s turns and memorise the route.','Find Selim\'s wound and press on it to stop the bleeding.']},
p5:{ti:'I Was Expecting You',b:(st,fl)=>`${fl.mapKnow?'Left, left, a long straight, the sound of a bridge, right. Forty minutes. You burn every bit of it into your memory.\n\n':''}When the sack is pulled off you are under a bare bulb. Across from you sits a man in a pressed uniform and glasses. His voice is soft, almost polite.

— I am Major Rehn. Welcome.

He opens the file in front of him and reads without looking down:

— Sergeant. Corporal Selim Kara. Private Mert Aydın, radio operator, first mission. Corporal… your Elif started school this year, didn't she?

Selim stops breathing.

Rehn smiles:

— Don't be surprised. I knew your names two days before you set out. Someone sold you to me, Sergeant. And that person is very close to you right now.

The door opens. They drag you into a dark corridor.`,
 ch:['Continue']},
k1:{ti:'Barracks 4',b:(st,fl)=>`Karataş Camp. A stone-walled barracks, a small barred window near the ceiling.

There is someone else inside: a bearded man in his forties, but fit. He holds out his hand.

— Captain Arda Tekin. Pilot. Shot down three weeks ago. Welcome… though nobody is welcome here.

He takes a piece of bread from his pocket and gives it to Mert. He explains how the camp works: when the guards change, which one is harsh, which one is old and tired.

But some things don't escape you. A man held prisoner for three weeks has clean fingernails. His socks are new. And he has bread in his hand; nobody here saves bread, they eat it at once.

${fl.selimOK?'Selim\'s bleeding has stopped but he has a fever.':'Selim\'s wound is still seeping. His face is ash grey.'}`,
 ch:['Trust Arda. Tell him who you are and how you were caught.','Be polite but say little. Watch Arda.','Selim first. Tear your shirt and bind his wound.']},
k2:{ti:'The Lamp',b:(st,fl)=>`They come for you at midnight. The same bulb, the same polite voice.

Rehn lays a map in front of you.

— You moved your battalion's ammunition depot. Where is the new one? Just one mark. In return I take Corporal Selim to a surgeon tonight. ${fl.selimOK?'His wound is clean, but his fever is climbing. An infection would kill him in a week.':'His wound is infected. Without surgery he will lose the leg, maybe his life.'}

${fl.toldArda?'Then he adds: "You told your friend you knew Eagle-3\'s route very well. So you know the depot too."\n\nYour blood runs cold. You only told that to Arda.':'He waits. He sets the pen down on the map.'}`,
 ch:['Refuse. "Name, rank, service number. Nothing else."','Mark a false location. It has to be convincing.','Show him the real location. Selim\'s life is worth more than a depot.']},
k3:{ti:'The Old Guard',b:(st,fl)=>`${fl.traitor?'They take Selim that night and bring him back in the morning with a bandaged leg. It doesn\'t take him long to guess what his life was traded for. He never looks at you again.':fl.fakeIntel?'Two days later the camp is in turmoil. Rehn\'s troops raided the valley you marked and found it empty. That afternoon Arda is called in for questioning. He comes back an hour later. Not a scratch on his face.':fl.lieCaught?'He caught your lie at first glance. For two days they kept you in a dark cell. When you return, Arda hands you a piece of bread and says, "You should have told him."':'They throw you back into the barracks in the morning. Your ribs ache. Selim\'s fever is rising, and at night he mumbles Elif\'s name.'}

That night the hatch in the door opens. The old guard *Tobas* passes in a canteen of water. He is sixty if a day; his hands tremble.

— My son was taken prisoner too, on your side, four years ago. When he came home he told me, "They treated me like a human being."

He switches off his torch and waits.`,
 ch:['Ask Tobas for help: "One night, one door. We\'ll handle the rest."','Ask for medicine for Selim. He has to live first.','Thank him but ask for nothing. You can\'t trust anyone.']},
m1:{ti:'Arda\'s Plan',b:(st,fl)=>`A week later Arda gathers you in a corner of the barracks and lowers his voice.

— An old storm drain runs under the kitchen. Thursday night the supply truck comes. While they refuel the generator, the lights go out for four minutes. Four minutes, gentlemen. The drain comes out at the creek outside the fence.

Mert's eyes light up. Selim gives Arda a long look and turns to you:

— How does a pilot learn all this in three weeks, Sarge?

${fl.fakeIntel?'You remember that day: Arda came back from questioning without a scratch.':''}${fl.toldArda?'You remember Rehn\'s words: you only told Arda about Eagle-3\'s route.':''}${fl.clue1?'Clean fingernails. New socks. Saved bread.':''}`,
 ch:['The plan is good. You go with Arda on Thursday night.','Cut Arda out. Only the three of you know the day and time.','Test Arda: tell him Thursday, but go on Tuesday night.'],
 why:[null,null,'You have no reason to suspect Arda']},
m2:{ti:'The Wire',b:`There is a rusty grate at the mouth of the drain, and it is locked. To pick it you need a thin, stiff wire. Wire like that only exists in the workshop, where you are forced to work two hours a day.

Mert jumps in at once:

— I'll get it, sir. Nobody suspects me.

Selim shakes his head:

— Don't throw the kid away.`,
 ch:['Let Mert do it. He\'s young and quick.','Get the wire yourself. The risk should be yours.','Ask Tobas. Nobody searches the old guard.'],
 why:[null,null,'Tobas doesn\'t trust you that much yet']},
m3:{ti:'Last Interrogation',b:(st,fl)=>`${fl.mertBeaten?'They caught Mert in the workshop. They didn\'t find the wire, but he couldn\'t walk for two days. Now you will have to pick the lock with a sharpened spoon, and that will take much longer.\n\n':fl.wire?'The wire is under the plank of Selim\'s bunk. Every time you reach out, you check that it is still there.\n\n':'You couldn\'t get the wire. You will have to pick the lock with a sharpened spoon.\n\n'}The night before the escape, Rehn calls you in once more. This time there is no bulb, no map. Just a chair and a glass of tea.

— There will be a prisoner exchange soon, Sergeant. I write the list. Read a short statement to the camera, "Your commanders started this war", and you will be home by morning.

He pushes the tea glass towards you.

— Or… are you planning something? Tell me, and no one gets punished.`,
 ch:['Deny it without blinking.','Agree to read the statement. Getting home matters more than anything.','Ask him about Arda: "Why don\'t you tell me the name of the pilot who brings you information?"'],
 why:[null,null,'You don\'t have enough evidence about Arda']},
e1:{ti:'Four Minutes',b:(st,fl)=>`${fl.shook?'Rehn had paused for a moment; he took off his glasses, wiped them and said, "What pilot?" That pause told you everything.\n\n':''}${fl.test?'Tuesday night. Arda is waiting for Thursday; so, probably, is Rehn.':fl.planArda?'Thursday night. Arda is beside you, excited. Perhaps too excited.':'Night. Arda is asleep, or pretending to be. The three of you are on your feet.'}

In the yard the generator coughs, then dies. The camp sinks into pitch darkness.

${fl.tobas?'The barracks door clicks. Tobas has left the lock open.':fl.wire?'You slide the wire into the lock. One, two, three… click.':'You work the lock with the spoon. The seconds drain away. One minute… a minute and a half…'}`,
 ch:['Run for the kitchen. The drain starts there.']},
e2:{ti:'The Drain',b:(st,fl)=>`The grate opens. Inside is waist-deep, cold, stinking water. The ceiling is so low your back scrapes the stone.

${fl.selimSaved||fl.meds?'Selim\'s leg was treated, but he still limps.':fl.selimWorse?'Selim\'s leg is swollen and he has a fever. He clenches his teeth at every step; he can\'t walk hundreds of metres alone.':'Selim\'s leg is slowing him down.'} ${fl.mertHurt||fl.mertBeaten?'Mert is limping too.':''}

The drain is a hundred and eighty metres long. The lights will be back in three minutes.

Selim stops and turns to you:

— Sarge. Leave me. You get out, then bring help.`,
 ch:['"Nobody stays behind." Take Selim on your back.','Carry Selim between you and Mert.','Accept Selim\'s offer. You\'ll come back for him… maybe.']},
e3:{ti:'The Exit',b:(st,fl)=>fl.planArda?`The moment your head comes out of the drain, two searchlights blaze on at once.

Outside the fence, right at the exit, ten soldiers are waiting. Rehn's polite voice comes over the loudspeaker:

— Congratulations, Sergeant. Right on time.

Arda takes a step back. He doesn't even raise his hands. One of the soldiers offers him a cigarette.

— I'm sorry, says Arda. Truly. But I want to go home.

Everything fits into a single second.`:fl.test?`You come out of the drain into the creek. There is no one around.

In the distance, at the far end of the camp, something catches your eye: at the foot of the north gate, where the Thursday ambush would be, searchlights are waiting on the back of a truck. The trap was ready. But for the wrong night.

Arda really was the informant. And now his lie is protecting you.

For the first time, a smile appears on Mert's face.`:`You come out of the drain into the creek. At that very moment the camp sirens start to wail.

Arda must have noticed the empty bunks. Or told Rehn. Dogs start barking into the night.

But the exit is clear. You have a ten-minute head start.`,
 ch:['Throw yourself on Arda and take him hostage.','Dive back into the dark drain and escape down another branch.','Run for the forest. Don\'t stop.']},
e4:{ti:'The Forest',b:(st,fl)=>`${fl.hostage?'You lock your arm around Arda\'s neck. The soldiers can\'t shoot; Rehn doesn\'t want to lose his man. Using him as a shield, you back away into the forest. Among the trees you shove him to the ground. He is sobbing.\n\n':''}The forest is pitch black. ${fl.test?'There is no sound behind you; your absence won\'t be noticed until morning.':'There are dogs behind you, getting closer.'}

${fl.mapKnow?'You remember the truck ride: the sound of the bridge, then the long straight. The Black Water river is to the south, six kilometres at most.':'You can\'t tell where the river is. There are only the stars.'}`,
 ch:['Take the shortcut down the old village road.','Go round through the deep forest. Slow but safe.','Get into the creek and walk in the water. Let the dogs lose the scent.']},
f1:{ti:'Black Water',b:(st,fl)=>`You reach the river as dawn breaks. Black Water is swollen with spring melt, fast and ice cold. The far bank is a hundred metres away. That is your land.

A hundred metres to the right there is a bridge. At the end of the bridge, a guard hut and two soldiers.

${fl.patrol?'Behind you, among the trees, a patrol\'s torches flicker. They have seen you.':'For now there is no one behind you.'} ${fl.leftSelim?'Mert hasn\'t said a word since you left Selim in the drain.':'Selim leans against a tree, his leg trembling. He can\'t swim in this current.'}

Mert takes something from his pocket: a red signal flare he stole from the camp.`,
 ch:['Tie your belts together and swim across together.','Storm the guard post on the bridge.','Fire the flare at the far bank. Let our side see it.']},
f2:{ti:'The Last Metres',b:(st,fl)=>`${fl.swam?'The current drags you downstream. Selim\'s belt slips from your hands, and you catch it once more. And at last your knees touch mud.':fl.bridge?'Fast and silent. The two sentries drop their weapons. You run across the bridge, your boots echoing on the planks.':fl.flare?'The red light bursts in the sky. A minute later a machine gun on the far bank silences the guard hut and a boat is launched.':fl.flareFail?'The flare falls into the water and dies. The soldiers at the post turn their heads. There is nothing to do but run.':'The current is stronger than you thought.'}

${fl.lost?'Something goes wrong. A hand grips your foot, then lets go.':'Someone on the far bank shouts: "Who are you?"\n\nYou try to answer but no voice comes. In the end Mert shouts:\n\n— Eagle-3! Eagle-3 is home!'}`,
 ch:['Continue']},
end_eve:{b:(st,fl)=>`All three of you are alive.

A week later Selim wakes up in the military hospital after the surgery that saves his leg. Elif comes with a bunch of wildflowers and climbs onto her father's bed. Selim looks at you and just nods. That is enough.

Mert writes every detail into his report: the frequency, the call sign, the empty trucks. ${fl.photo?'Your photographs land at headquarters like a bomb.':''} Two weeks later a signals officer at headquarters is arrested. He was the one who sold Eagle-3.

${fl.hostage?'Arda Tekin is returned in a prisoner exchange and arrested. At his trial he says Rehn promised him "a way home".':fl.test?'You are the one who writes in your report that Arda Tekin was the informant. A note is added next to his name on the camp list.':'You never hear from Arda Tekin again.'}

As the medal is pinned to your chest at the ceremony, only one thing is on your mind: the ice-cold water of Black Water, and that voice from the far bank.

*No one was left behind.*`},
end_bedel:{b:(st,fl)=>`You climb out on the far bank. ${fl.leftSelim?'But Selim is not with you.':'But someone is missing.'}

${fl.leftSelim?'A month later Selim\'s name appears on a prisoner exchange list. He was caught in the drain. He lost his leg. At the exchange his eyes meet yours and he says nothing.':'The current took Selim from you. His body was found three days later at a mill weir in a village downstream. In his pocket, soaked and falling apart, was a drawing by Elif.'}

Mert never says anything to you. But he puts in a request to go on his next mission with another team.

The reports reveal who sold Eagle-3. Justice is done. But every night you have the same dream: a lost hand, a drain, dark water.

*You survived. You pay the price every day.*`},
end_kirli:{b:(st,fl)=>`You come home. But they don't welcome you like a hero.

Two days before your escape, Vaskar artillery hit the battalion's new ammunition depot. The place you marked for Rehn. Four soldiers died.

Rehn didn't hide where the information came from; at the prisoner exchange talks he put your signed statement on the table.

At the court martial Selim takes the stand. He knows what the surgery that saved his leg cost. He speaks without looking at you:

— Sarge did it to save my life. But I would never have wanted it.

*Selim lived. Four families are in mourning. You are the reason for both.*`},
end_anlasma:{b:(st,fl)=>`The camera's red light comes on. You read the sentences on the paper in front of you. Your voice doesn't shake; that is what frightens you most.

The next morning there is a prisoner exchange. Only your name is on the list.

Selim and Mert stay in the camp. Your video runs on Vaskar state television every hour for a week.

No one is waiting for you at home. Just an envelope: your discharge from the army.

Six months later a letter arrives, from Mert, who came back in an exchange. A single sentence:

*"Selim died in the drain. He tried to escape. He asked me to tell you: take care of Elif."*`},
end_karanlik:{b:(st,fl)=>`${st.saglik<=0?'Your body can take no more. Your knees buckle and the ground rises to meet your face.':'The dark branch of the drain ends in a wall. Behind you the torches are getting closer.'}

When you open your eyes you are back in Karataş. This time not in the barracks, but in a windowless solitary cell.

Rehn is standing in the doorway.

— You won't try again, Sergeant. We both know that.

Weeks turn into months. You never see Selim or Mert again.

One day a canteen of water comes through the hatch. Tobas.

— When the war is over, he says. Hold on. Wars end one day.

*This is not the end of the story. But for you, another story begins.*`}
}};
})();
