/* KRİZ MASASI · English layer (logic lives in st2_kriz.js) */
(function(){
TALE_EN.kriz={
meta:{ti:'Crisis Room',genre:'Politics · Thriller',sub:'Nine civilians are dead. Everyone wants revenge. What if it\'s the wrong enemy?',
 pitch:'At midnight a border town was hit. The drone is Vaskar-made, the video is online, the people are in the streets and the army awaits your order. But the traces in the wreckage say something else, and Vaskar\'s president sends you a secret message: "I didn\'t send it." Seventy-two hours. You will either start a war or stop one.',
 chapters:[{ti:'03:12',sub:'Greenvale is hit'},{ti:'Evidence',sub:'Traces in the wreckage'},{ti:'The Deal',sub:'Kessel\'s offer'},{ti:'The Coup',sub:'The capital burns'},{ti:'Morning',sub:'The decision at the podium'}],
 statDefs:[['halk','Public','var(--acc)'],['diplomasi','Diplomacy','var(--blue)'],['hazirlik','Readiness','var(--green)']]},
medal:'State Order of Crisis Leadership',
end:{baris:'Architect of Peace',soguk:'Cold Peace',savas:'War',zafer:'Bloody Victory',dusus:'The Fall'},
scenes:{
r1:{ti:'03:12',b:`The phone wakes you. It is 03:12.

— Mr President, they've hit Greenvale.

Twenty minutes later you are in the Crisis Room. On the screens, a burning marketplace. A drone has fired a missile into the border town of Greenvale. Nine civilians dead. Three of them children.

Four people around the table:

*General Tuna Kara*, Chief of the General Staff, his fist on the table:

— The drone is Vaskar-made. We know which base it took off from. I can wipe it off the map within two hours.

*Aylin Er*, Foreign Minister:

— If we strike without evidence, we are the ones starting the war.

*Kerem Aksoy*, head of intelligence, is quietly looking at his notes. *Deniz Yalın*, head of communications, holds up her phone: the attack has been the number one topic on social media for hours.

Everyone is looking at you.`,
 ch:['Authorise Tuna: strike the drone base.','Put the army on alert, but don\'t open fire.','Call Vaskar\'s President Kessel on the emergency line.']},
r2:{ti:'The Video',b:(st,fl)=>`${fl.strike1?'At 05:40 our missiles hit the drone base. Vaskar state television shows the burning hangars and screams about "a cowardly attack".\n\n':fl.called?'Kessel picks up on the first ring. His voice is tired. "We didn\'t send it," he says. "I swear." Then the line drops.\n\n':''}07:00. Deniz plays a video. Soldiers in Vaskar uniforms watch Greenvale burn, laughing and raising their glasses. It has already been viewed forty million times.

— The people are in the streets, sir. They're gathering outside parliament. They want revenge.

Deniz lowers her voice:

— But there's something. Our technical team thinks the video may be fake. The shadows don't match. They're not sure yet.

In an hour you address the nation.`,
 ch:['Speak hard: "They will answer for this."','Speak calmly: "The investigation continues, no one will rush."','Announce that the video may be fake.']},
r3:{ti:'Wreckage',b:(st,fl)=>`${fl.fakeFail?'Your statement backfires. The opposition says "The President is defending the enemy." You drop ten points in the polls.\n\n':fl.fakeOk?'The technical team finds and publishes the proof the same day: the uniforms in the video were replaced three years ago. The public is split, but the anger cools by a degree.\n\n':''}In the afternoon Kerem lays the first photographs of the drone wreckage on the table.

— Kestrel-7. Yes, the Vaskar army uses it. But look: the serial numbers have been scraped off. Nobody bothers with that on an official operation. And this model exists in only one unit: *General Morav's 3rd Army.*

— Who is Morav? asks Aylin.

— Kessel's biggest rival. There have been coup rumours for a year. And he's the only Vaskar general who wants war.`,
 ch:['Kerem, send the wreckage to the lab. I want every screw.','Bring me everything you have on Morav.','Share the information with our allies right away.']},
r4:{ti:'The Border',b:(st,fl)=>`The second night. Tuna's voice has never been so tense:

— Vaskar tanks are moving to the border. Sixty tanks, two mechanised brigades. ${fl.strike1?'They\'re using our strike on the base as a pretext; they say "they attacked first".':'They claim we were preparing an attack.'}

Kerem cuts in:

— Guess which units. *3rd Army.* Morav's troops. They may be moving without Kessel's orders.

Tuna slams the table:

— Whoever's orders they're under, those tanks are on our border!`,
 ch:['Send two divisions to the border. Show strength.','Pull your forces ten kilometres back from the border. A buffer zone.','Call an emergency meeting of the UN Security Council.']},
r5:{ti:'Private Line',b:(st,fl)=>`04:50. You haven't slept. You are alone in the Crisis Room; on the screens, thermal images of the tanks on the border.

The door opens. Kerem, a piece of paper in his hand, out of breath:

— Sir. A message from Vaskar's President Kessel, on his private channel. For you only.

You take the paper:

*"I did not send that drone. The tanks on the border did not go on my orders. I cannot control my own army. Morav wants a war, because a war will carry him to power. Within forty-eight hours there will be a coup or a war. Perhaps both. Help me. — I.K."*

Kerem whispers:

— This could also be a trap, sir.`,
 ch:['Continue']},
s1:{ti:'Trust',b:`In the morning you read Kessel's message out in the Crisis Room. The room goes quiet.

Tuna speaks first:

— It's a stalling tactic. They want us waiting while they prepare to attack.

Aylin shakes her head:

— Or he really is asking for help. I know Kessel. He doesn't want war.

Deniz looks at her phone:

— If we leak this message, the public will see Vaskar is divided. But we'd burn Kessel.`,
 ch:['Aylin meets Kessel\'s envoy secretly in a neutral country.','I won\'t believe anyone without seeing evidence.','Leak the message to the press.']},
s2:{ti:'The Lab',b:(st,fl)=>`${fl.secretTalk?'Aylin returns in the evening: "Kessel is serious. He wants the location of Morav\'s command centre. In return he says he\'ll arrest Morav."\n\n':fl.leaked?'The message is headline news worldwide. In Vaskar, Kessel is declared "a traitor collaborating with the enemy". You\'ve strengthened Morav\'s hand.\n\n':''}Kerem's team worked through the night.

${fl.debris?'— The fuel residue in the wreckage matches the fuel depot at Morav\'s Black Plain base exactly. Our team found a route in the drone\'s flight computer: take-off from Black Plain, a straight line to Greenvale. This is Morav\'s work.':fl.morav?'— Last month Morav received a large payment from a foreign arms company. And half of the accounts that first shared the video are linked to Morav\'s propaganda unit. They were created two days before the Greenvale attack.':'— We have nothing definite, sir. Only a strong suspicion.'}

Tuna listens in silence. Then:

— If it's Morav, nobody will object to us hitting Morav.`,
 ch:['Reveal the evidence to the world.','Secretly hand the evidence to Kessel.','Have a precision strike prepared against Morav\'s command centre.']},
s3:{ti:'Parliament',b:(st,fl)=>`Day three. A hundred thousand people outside parliament. On the placards, photographs of the children killed in Greenvale.

Deniz reads the latest poll: ${st.halk>=55?'your support is high, but fragile.':st.halk>=35?'thirty-eight percent. The public is undecided.':'twenty-nine percent. The public doesn\'t trust you.'}

On television the opposition leader says "The President is afraid" and announces they are preparing a motion of no confidence. The vote is in four days.

A letter arrives from Greenvale. Written by the mother of one of the children who died. A single line:

*"I don't want revenge for my son. I want no other mother to live through this."*`,
 ch:['Show parliament the evidence in a closed session.','Go to Greenvale. Meet the families one by one.','Declare a state of emergency and ban the protests.']},
t1:{ti:'Kessel',b:(st,fl)=>`${fl.visited?'In Greenvale an old man takes your hand and says, "Don\'t go to war, let\'s not lose our children too." The cameras film everything.\n\n':fl.emergency?'Police cordons in the streets. The protests are broken up. The foreign press writes about "an authoritarian turn".\n\n':''}Midnight, an encrypted video line. On the screen, Ivar Kessel. He looks sixty, but his eyes are as tired as an eighty-year-old's.

— I'll tell you the truth. Morav's units are preparing to surround the capital. I have two divisions that remain loyal. If I know the exact location of Morav's command centre, I can have him arrested tonight.

He pauses.

— But I want one more thing. Morav will stage another provocation on the border. Please… don't respond. If you fire a single round, my people will unite behind him.`,
 ch:['Give him the location of Morav\'s command centre.','First I want an apology. For Greenvale, in public.','Promise nothing. Hang up.'],
 why:['You don\'t know where Morav is; you haven\'t asked Kerem for anything yet',null,null]},
t2:{ti:'Provocation',b:(st,fl)=>`${fl.apology?'The next morning Kessel goes on television and apologises for Greenvale. "This was not done by the people of Vaskar," he says. Morav\'s channels declare him a traitor.\n\n':''}The next day, 14:20. The Hillvillage border post is under artillery fire. Three of our soldiers are killed.

Kerem confirms at once: the fire came from Morav's batteries. Exactly as Kessel said.

Tuna stands up. His eyes are red:

— Mr President, three of our soldiers are dead. If this army doesn't answer fire, no one will ever take us seriously again. Give me permission.`,
 ch:['Limited response: silence only the battery that fired.','Don\'t respond. Keep your word to Kessel.','Launch a full-scale air campaign. Destroy Morav\'s army.']},
u1:{ti:'The Capital Burns',b:(st,fl)=>`${fl.fullWar?'Our aircraft pound Morav\'s positions until morning. Morav goes on television shouting: "People of Vaskar! The enemy is attacking us!" The people rally behind him. Even Kessel\'s loyal divisions join him.\n\n':''}02:00. Live images from Vaskar's capital: tanks in the streets, fighting around the presidential palace.

Morav has launched the coup.

${fl.gaveLoc?'But something is going wrong for him: his command centre has been surrounded by Kessel\'s loyal units. Morav is in the field, but without a brain.':'Kessel is trapped in the palace. His loyal units are scattered.'}

Kessel's private line is blinking. His voice comes through with difficulty, gunfire in the background:

— Morav's air force is preparing to bomb the capital. If you close your airspace to their planes, they can't go round by the border. I'll win tonight. I'll be in your debt.`,
 ch:['Close our airspace to Morav\'s planes. Intercept if necessary.','Wait. You\'ll talk to whoever wins.','This is the chance: hit Morav\'s tanks on the border.']},
u2:{ti:'Before Dawn',b:(st,fl)=>`${fl.helpKessel?'03:30. Six of Morav\'s fighter jets approach our border. Our aircraft are in front of them. A single warning over the radio. Morav\'s pilots turn back.':fl.wait?'Until 05:00 it\'s unclear who will win. Fighting in the capital goes on until morning.':'The fighting on the border spreads. Vaskar\'s two armies, Kessel\'s and Morav\'s, unite against the same enemy: you.'}

${fl.fullWar?'Tuna shows a map on the screen. "In three days we can advance as far as Black Plain," he says. Aylin buries her face in her hands.':fl.helpKessel&&fl.gaveLoc?'06:10. Kessel\'s voice on the line, calm this time: "Morav has been arrested. It\'s over."':fl.helpKessel?'Kessel holds the palace. But Morav is still free; his units are pulling back to the north.':'By morning Vaskar is split in two. Kessel holds the south, Morav the north.'}

At 09:00 you will make a statement to the world. Every camera will be on you.`,
 ch:['Continue']},
v1:{ti:'The Podium',b:(st,fl)=>`09:00. The press room is packed. Correspondents from forty countries. The flag behind you.

${fl.fullWar?'In the corner of the screen, live images: villages burning on the border. On both sides.':'In the corner of the screen, Greenvale\'s marketplace. Cleaned up, but still blackened.'}

You hold the speech Deniz prepared. But it has three different endings; you will decide which one to read.

${st.halk<35?'The no-confidence vote is in two days. Your majority in parliament is melting away.':''}`,
 ch:['Show all the evidence: Morav hit Greenvale, the video was fake. Offer peace.','Declare victory: "Our enemy has paid the price."','"We are cutting all ties with Vaskar." Close the border.','Widen the war: "We will go all the way to Black Plain."'],
 why:['A peace offer in the middle of a war convinces no one',null,null,null]},
end_baris:{b:(st,fl)=>`On the screens appear the drone's flight path, the fuel analysis, the source of the fake video. A murmur rises in the room.

${fl.gaveLoc?'At the same hour, Morav\'s trial begins in Vaskar.':'A week later, Morav is handed over in the north by his own officers.'}

A month later you meet Kessel in Greenvale. A memorial is raised in the marketplace. Kessel reads out the names of the nine dead one by one and shakes hands with each of their families.

${fl.restraint?'You personally visit the families of the three soldiers killed at Hillvillage. One father tells you, "My son\'s death didn\'t become a war. That\'s enough."':''}

The no-confidence motion is withdrawn. For the first time you are above sixty percent in the polls.

The mother in Greenvale writes another letter. Two lines this time:

*"No other mother lived through this. Thank you."*`},
end_soguk:{b:(st,fl)=>`War doesn't break out. But peace doesn't come either.

${fl.wait?'Vaskar is split in two; Morav in the north, Kessel in the south. Both sides blame you.':'The border closes. Ambassadors are recalled.'} On both sides of the border, soldiers will stare at each other for years.

Greenvale's marketplace reopens, but it is never as crowded as before. The town's young people move to the big cities.

You survive the no-confidence motion by a hair. Every day the opposition talks of "unfinished justice".

One night you sit in the empty Crisis Room. The screens are off. Kessel's private line never rings.

*You prevented a war. But you couldn't build the bridge that would prevent the next one.*`},
end_savas:{b:`Before your speech is over, fighting breaks out at three points on the border.

Vaskar's two armies are now under a single flag: Morav's. A week later Kessel is declared "missing".

The war lasts nine months. You reach Black Plain but cannot hold it. In the end the border is redrawn where it was before the war.

Nine people died in Greenvale. Eleven thousand died in this war.

Years later a history book writes that the Greenvale attack was a coup general's set-up. That you did exactly what Morav wanted. The book's last sentence:

*"The evidence was there. But nobody wanted to wait."*`},
end_zafer:{b:`Within three weeks Morav's army collapses. Morav is caught in a village house. Kessel returns to power in a devastated capital, but he is a weak man now.

There is an air of victory in the country. Your poll numbers go through the roof. Flags in the squares.

But the numbers are cold: four thousand three hundred soldiers, from both sides. Thousands of civilians in the border villages. Ten times Greenvale.

One day the second letter from the mother in Greenvale lands on your desk:

*"You avenged my son. Now how many mothers are like me?"*

You put the letter in your drawer. Every morning you take it out and read it.

*You won. But you no longer know what winning means.*`},
end_dusus:{b:`As parliament votes on the motion of no confidence, you switch off the television. You already know the result.

The people stopped trusting you. The streets erupted, the cabinet fell apart, your aides resigned one by one.

The first decision of the interim government that replaces you is to march to the border. Tuna Kara's plan. Exactly what Morav was waiting for.

As you leave the palace, Aylin walks you to the door.

— You tried to do the right things, she says. But you couldn't explain the right thing to the people.

*In a crisis, being right isn't enough. People have to listen to you.*`}
}};
})();
