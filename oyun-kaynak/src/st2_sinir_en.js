/* SINIR ÖTESİ · English layer (logic lives in st2_sinir.js) */
(function(){
TALE_EN.sinir={
meta:{ti:'Across the Border',genre:'Cross-border operation · Action',sub:'Rockets hit the town. The attackers are across the border, and they hold a hostage.',
 pitch:'At midnight, rockets rained down on the border town of Sarıkaya. The Shadow Front claimed the attack. Its leader, Scorpion, hides in the mountains across the border, in a cave called the Eagle\'s Nest, where he also holds an engineer kidnapped three weeks ago. You command the commando battalion. You will cross the border, win or lose a village\'s trust, and in the end decide who comes home.',
 chapters:[{ti:'Sarıkaya',sub:'Rockets in the night'},{ti:'Zerdeli',sub:'The village across the border'},{ti:'Eagle\'s Nest',sub:'The hostage in the cave'},{ti:'Scorpion',sub:'The shepherd\'s hut'},{ti:'Return',sub:'No one left behind'}],
 statDefs:[['moral','Team morale','var(--green)'],['istihbarat','Intelligence','var(--blue)'],['sivil','Civilian trust','var(--acc)']]},
medal:'Cross-Border Medal of Valor',
end:{zafer:'Eagle\'s Nest',yarim:'Half a Victory',sehit:'Fallen',kacti:'Scorpion Escaped',bedel:'A Heavy Price',cekilme:'Withdrawal'},
scenes:{
a1:{ti:'Sarıkaya',b:`01:40. The crackle of the radio wakes you.

— Sir, rockets are hitting Sarıkaya!

From your quarters' window you see the trails in the sky. They rise from Blackmount across the border and fall on the town. One hits the roof of the primary school.

By dawn the picture is clear: two civilians are dead. Uncle Rıza, the school caretaker, and the baker on the night shift. Eleven wounded. The rockets were fired from the Zerdeli valley across the border. The *Shadow Front* has claimed the attack.

You command the Bora Commando Battalion. On the radio, Brigadier General Selçuk Er, the brigade commander:

— Within forty-eight hours a cross-border operation will be approved. You will draw up the plan. But first, decide what you're doing tonight.`,
 ch:['Order counter-battery fire. Silence the launchers now.','Launch Lieutenant Elif\'s drone. Watch the firing points.','Go into town. Talk to the wounded and their families.']},
a2:{ti:'The map table',b:(st,fl)=>`${fl.retal?'The artillery pounded the valley for half an hour. The launchers fell silent, but the morning recon report is cold: they had been set up in empty fields, and the crews were long gone.\n\n':fl.drone?'Elif\'s drone watched the valley all night. By morning the screen showed three pickups and a cave mouth on the mountainside. The place the group calls the "Eagle\'s Nest".\n\n':'In the schoolyard you spoke with Uncle Rıza\'s son. "Sir," he said, "we are not leaving this town. Don\'t you leave us either." The whole town is watching you.\n\n'}At noon you gather around the map table in the operations tent.

*Captain Kaan Demirel*, your deputy, puts his finger on Blackmount's ridge:

— Let's fly onto the ridge tonight and march on Zerdeli at dawn. Fast and hard.

*Master Sergeant Mehmet Arslan*, the twenty-two-year sniper everyone calls "Hoca", shakes his head:

— Rotor noise echoes in that valley, sir. Let's cross on foot, up the stream bed. Slow but silent.

*Lieutenant Elif Tunç*, the drone operator, turns her screen:

— The group's field leader, code name Scorpion, is most likely in the Eagle's Nest. I need one more day to pin him down.

In the corner, Private Yusuf from Sarıkaya quietly hands out tea. His family lives in that town.`,
 ch:['Kaan\'s plan: helicopters onto the ridge tonight.','Hoca\'s plan: infiltrate on foot up the stream bed.','Give Elif one more day.']},
a3:{ti:'The last night',b:(st,fl)=>`${fl.wait?'During the night of waiting, two more rockets hit the town. Nobody died, but by morning a crowd gathered in the square: "What is the army waiting for?" Elif, though, came in at dawn with exact coordinates.\n\n':''}The last night before the operation. From the outpost's watchtower you look across the border. Blackmount is pitch-black.

Someone coughs behind you. Private Yusuf.

— Sir, take me with you. I know Zerdeli. My uncle used to bring sheep from there; I spent my childhood summers in that village. I speak their dialect, I know the goat paths.

He is twenty. Four months into his service. His eyes are determined.

Kaan steps up and says quietly:

— Sir, he's a rookie. But he's right: nobody knows that village better than he does.`,
 ch:['Take Yusuf on the team. He knows the paths.','No. I won\'t take a rookie across the border.']},
b1:{ti:'Across the border',b:(st,fl)=>`${fl.heli?'The helicopters glide in a hundred meters below the ridgeline. Doors open, ropes drop. In ninety seconds everyone is on the ground. The landing zone is quiet.\n\nHalf an hour later Elif whispers on the radio: "Movement in the valley. They may have heard the rotors."':'Six hours in the stream bed. Ice-cold water up to your knees. Nobody speaks; only breathing and the sound of water. Before dawn you reach the ridge. No one saw you.'}

As the day breaks, mist rises from the valley. Suddenly Hoca raises his hand. Everyone drops flat.

Twenty meters away, a shepherd boy. Twelve at most. He stands among his goats, staring at you. He holds a cheap mobile phone.

Nobody moves. Neither does he.`,
 ch:['Let the boy go. Take his phone, give him some bread.','Keep the boy with you until the operation is over.','Let Yusuf talk to him in his own dialect.'],why:[null,null,'Yusuf must be on the team']},
b2:{ti:'Zerdeli',b:(st,fl)=>`${fl.boyTalk?'The boy\'s name is Mirza. He talks with Yusuf for ten minutes, shy at first, then quickly. Then he points at the upper village: "Armed men are in Hacı Nuri\'s barn. The villagers are afraid of them."':fl.boyHeld?'The boy doesn\'t say a word all day. Towards evening he starts murmuring his mother\'s name. Hoca gives him his own ration and doesn\'t look at anyone again.':'The boy disappears behind the hill with his goats. An hour later a pickup roars out of the village towards the mountain, raising a cloud of dust.'}

Zerdeli is a village of forty houses. Stone walls, flat roofs, a fountain in the middle. Elif's drone shows a large barn at the top of the village. Two armed guards in front, and a truck by the door.

— Thermal shows crates inside, Elif says. The rockets may be there. But sir, there are women and children in the village too.

Kaan checks his magazine. Hoca lowers his binoculars.

— The village headman, Hacı Nuri, Elif says. The barn is his. Whether he's with them or in their grip, we don't know.`,
 ch:['Raid the barn silently tonight.','Meet Hacı Nuri in secret.','Call in an airstrike on the barn.']},
b3:{ti:'The barn',b:(st,fl)=>`${fl.raid&&!fl.raidFail?'When the barn door gave way, inside were four rocket launchers, ammunition crates and a map on the wall. A red mark on it and, next to it, two handwritten words: *Eagle\'s Nest.* Not a single civilian in the village was hurt.':fl.raidFail?'The fight dragged on. A truck escaped into the dark through the barn\'s back door. Only empty crates and a torn map were left. One piece shows the goat path up to the Eagle\'s Nest.':fl.nuri?'Hacı Nuri met you behind the stable. His hands were shaking. "They took my son by force," he said. "He\'s twenty. The barn is theirs now. Every midnight a truck comes and carries the rockets up the mountain." Then he handed you a folded sheet: a hand-drawn map of the goat path to the Eagle\'s Nest.':fl.nuriFail?'Hacı Nuri didn\'t open his door. An hour later whistles rose from one end of the village. A warning. The barn was emptied and the guards fled up the mountain by truck.':'The bomb flattened the barn. Secondary explosions went on for half an hour; the ammunition really was there. But the fire spread to two houses next door. In the morning the villagers pulled an old woman from the rubble. Wounded, but alive. The village women won\'t even look at you.'}

At midnight Elif brings you one of the radio conversations she has intercepted. Her face is white:

— Sir, remember the road engineer Cem Kaya, kidnapped at the border three weeks ago? He's alive. They're holding him in the Eagle's Nest. Scorpion is there too.

Kaan leans over the map:

— Four hours of climbing. Tonight or never.`,
 ch:['The whole team climbs the goat path.','Push fast up the main trail.','Send Hoca to the opposite ridge as a sniper; you approach from below.'],why:['You need the map of the path',null,null]},
c1:{ti:'Eagle\'s Nest',b:(st,fl)=>`${fl.fast?'Halfway up the main trail Kaan suddenly stops. Twenty centimeters from his boot, a half-buried wire. By morning you find three more mines. The climb takes two hours longer and everyone is exhausted.':fl.goat?'The goat path is narrow and steep, but empty. Hacı Nuri\'s drawing, or the map from the barn, proves right stone by stone. At three in the morning you are right above the cave.':'Hoca settles on the opposite ridge. His calm voice comes over the radio: "Two guards at the entrance, one with a radio. Both are mine."'}

A generator hums at the cave mouth. Elif's thermal camera counts about fifteen people inside. And in a side room, someone chained to the wall. Not moving, but warm. *Cem Kaya.*

A voice on the group's frequency. Calm, mocking:

— Don't let the soldiers freeze on the mountain. Let them come up. Tea is ready.

Elif looks up:

— That's Scorpion. Whether they're expecting us or bluffing, I can't tell.

Kaan:

— If we go in, we can save the hostage, but it's a maze in there, sir.

Brigadier General Selçuk on the radio:

— Air support is ready. One bomb seals the entrance. But the hostage stays inside. Your call.`,
 ch:['Go in. The hostage first.','Bomb the entrance. Catch whoever runs outside.','Hoca takes out the guards silently; slip inside.'],why:[null,null,'Hoca must be on the opposite ridge']},
c2:{ti:'The tunnels',b:(st,fl)=>`${fl.rescued?'You find Cem Kaya in the side room. Thin, bearded, his wrists raw, but alive. His first word: "Mom. Does my mom know I\'m alive?"':fl.rescueFail?'The side room is empty. The chains hang on the wall, the blanket on the floor is still warm. They took the hostage out through another tunnel. A name is chalked on the wall: *Cem.* A date beneath it.':'The bomb collapses the entrance. When the dust settles, the thermal camera shows no movement inside. You don\'t want to think about how Cem Kaya\'s mother will be told.'}

${fl.yusuf&&!fl.bomb?'On the way out a bullet hits Yusuf in the shoulder. Kaan hoists him onto his back. Yusuf clenches his teeth: "I\'m fine, sir, I\'m fine."\n\n':''}Elif's voice on the radio:

— Sir, a group came out of the back tunnel! Three people, heading down the far side of the mountain. One is on the radio. Voice analysis: Scorpion.

Kaan's face glistens with sweat. The team is tired, there are wounded${fl.rescued?', and a rescued hostage':''}. The helicopter landing zone is an hour behind you.`,
 ch:['Go after Scorpion.','First get the wounded and the hostage to the landing zone.']},
d1:{ti:'The shepherd\'s hut',b:(st,fl)=>`${fl.chase?'You follow the back tunnel\'s trail. As dawn breaks, Elif\'s drone finds him.':'While you carry the wounded to the landing zone, Elif\'s drone finds him.'}

On the far side of the mountain, by a stream, a stone shepherd's hut. Scorpion and two bodyguards are inside. In front of the hut a woman is hanging laundry. Two small children play by the door.

— We don't know whose family they are, Elif says. Maybe the shepherd's. Scorpion may be using them as shields.

Brigadier General Selçuk:

— Air support is ten minutes out. This man fired forty rockets in two years. Don't forget Sarıkaya. But it's your call.

${fl.nuri?'Hacı Nuri\'s voice on the spare radio Elif gave him: "Commander, that hut belongs to Halil the shepherd. The woman is his daughter-in-law, the children his grandchildren. Scorpion is holding them hostage."':''}`,
 ch:['Surround the hut and call on him to surrender.','Order the airstrike.','Wait until the woman and children are clear.']},
d2:{ti:'Scorpion',b:(st,fl)=>`${fl.strike?'The bomb levels the hut. Scorpion is dead. So are the woman and the two children. On the evening news, the group\'s channels show the children\'s photos and call it a "massacre". Nobody in Sarıkaya celebrates.':fl.escaped?'At dusk you see four people leave the hut. But the woman and children are between them. Hoca takes aim, then slowly takes his finger off the trigger. You can\'t fire. Scorpion disappears into the dark along the stream.':fl.kaanHurt?'They answer the call with bullets. The firefight lasts ten minutes. One bodyguard is killed; Scorpion is taken wounded. The woman and children are saved. But Kaan is shot in the leg. He\'s losing blood.':fl.waited?'In the afternoon the woman takes the children down to the stream. They don\'t come back. Hoca drops the guard at the door with a single shot and the team storms in. Scorpion is on the floor before he can reach his rifle. In handcuffs, his face looks older than on the posters you\'ve seen for months.':'Hoca makes the call in the local dialect. For half an hour, nothing. Then the door opens. First the woman and children come out. Then the bodyguards, throwing their rifles down. Last comes Scorpion, hands on his head. His face looks older than on the posters you\'ve seen for months.'}

Elif on the radio:

— Sir, at least thirty men are climbing up from the valley. Survivors from the Eagle's Nest and men gathered from the villages. The helicopters are twenty minutes out.`,
 ch:['Continue']},
e1:{ti:'Return',b:(st,fl)=>`The landing zone is on the flat of the ridge. Rocks all around, the valley below. The militants' voices grow louder; the first bullets hit the rocks.

${fl.caught?'Scorpion sits handcuffed at the foot of a rock, smiling: "You won\'t get me out of here alive, Major."\n\n':''}${fl.rescued?'Cem Kaya is wrapped in a blanket, shaking, but he doesn\'t take his eyes off you.\n\n':''}${fl.kaanHurt?'There\'s a tourniquet on Kaan\'s leg. His face is chalk-white.\n\n':''}${fl.yusuf?'Yusuf rests his rifle on a rock with his wounded shoulder.\n\n':''}Hoca crawls up beside you:

— Twenty minutes, sir. Either we hold this place, or we find another way.`,
 ch:['Defend the landing zone. Everyone goes home together.','Go down to the village and wait for the helicopter at Hacı Nuri\'s house.','Put the wounded on the helicopter; you stay behind as rear guard.'],why:[null,'You must have met Hacı Nuri',null]},
end_zafer:{b:(st,fl)=>`As the helicopters descend over the ridge, the last group of militants falls back into the valley. Everyone boards. Everyone. ${fl.village?'Hacı Nuri stands at his door, hand on his heart, seeing you off.':''}

When you land in Sarıkaya, the whole town is in the square. Cem Kaya's mother pushes through the crowd, embraces her son and doesn't let go for a long time.

A week later Scorpion is in court. He lays out the group's network on the border: depots, routes, names. Within three months, the Shadow Front's presence on Blackmount collapses.

${fl.yusuf?'Yusuf\'s shoulder heals. On the day he\'s discharged from hospital he brings you a photo: Mirza and his goats. "They sent it from the village, sir."\n\n':''}The school's new roof is finished before spring. At the opening, the children unfurl a banner: *Thank you for not leaving us.*

*You went across the border. And you brought everyone back.*`},
end_yarim:{b:(st,fl)=>`The helicopters pick you up from the ridge. Scorpion is handcuffed, head bowed.

Sarıkaya greets you with applause. Scorpion's capture leads the evening news.

But there is one house where the lights stay off. Cem Kaya's mother won't open the door.

${fl.bomb?'Three days later, the search team finds Cem in the rubble of the Eagle\'s Nest.':'A month later, in his testimony, Scorpion says they "sold" Cem to another group. The teams tracking him are still in the mountains.'}

One evening you knock on that door yourself. The woman looks at you for a long time, then says only one thing:

— You did everything you could. I know. But I want my son.

*You hit the target. But you left someone behind, and you will never forget it.*`},
end_sehit:{b:(st,fl)=>`When the helicopters dropped onto the ridge, the fight had reached its final moment. ${fl.yusuf?'Yusuf, despite his wounded shoulder, kept firing from behind the rock to the very end. As soon as he boarded the last helicopter he closed his eyes and never opened them again.':'Hoca kept firing from behind the rock until everyone was aboard. He was the last to board the last helicopter. There was a bullet in his chest. He closed his eyes before you reached Sarıkaya.'}

${fl.caught?'Scorpion was captured. ':''}${fl.rescued?'Cem Kaya was reunited with his mother. ':''}The papers called the operation a "success".

The funeral is held in Sarıkaya. The whole town is there. You carry the flag-draped coffin on your shoulder.

${fl.yusuf?'Yusuf\'s mother draws you aside: "He wanted to go with you, sir. He always talked about you." She gives you Yusuf\'s service photo.':'You keep Hoca\'s twenty-two-year-old binoculars on your desk. You look at them every morning.'}

*You completed the mission. But you paid for it with a name.*`},
end_kacti:{b:(st,fl)=>`The helicopters pick you up. Everyone is alive. ${fl.rescued?'Cem Kaya is with you too.':''}

But Scorpion isn't.

A week later the group's channel posts a video. Scorpion, Blackmount behind him, smiles at the camera: "The soldiers came to our mountain and went home empty-handed."

But in the comments under that same video there's something else. Someone from Zerdeli wrote: "The soldiers didn't fire, to save the woman and the children. You hid behind them."

That comment is shared thousands of times overnight. Support for the group in the valley melts away. ${fl.nuri?'A month later, Hacı Nuri\'s son escapes the group and surrenders at the outpost.':''}

*You couldn't catch Scorpion. But in the eyes of a valley, you beat him.*`},
end_bedel:{b:(st,fl)=>`The helicopters pick you up. Scorpion is dead. The official statement is short: "Neutralized across the border."

But the photos left on the mountain live longer. Two children, a woman, a destroyed shepherd's hut. The photos make headlines around the world.

An international inquiry begins. Brigade command asks you for a written statement. Within a month, hundreds of new recruits join the Shadow Front; those two children's faces are on their posters.

The next rocket hits Sarıkaya forty days later.

One night Hoca knocks on your door, two cups of tea in hand.

— Sir, he says, sometimes hitting the enemy isn't the same as beating him.

*You killed Scorpion. But a hundred more Scorpions were born in his place.*`},
end_cekilme:{b:`The team is spent. The wounded can't be carried, ammunition is running low, Kaan's voice trembles on the radio.

Brigadier General Selçuk's order is short: "Abort the operation. Come back."

All night you withdraw down the stream bed. When you cross the border at dawn, nobody speaks.

In Sarıkaya, journalists wait outside the outpost. The group's channel screams: "We drove the soldiers off our mountain."

A week later a new battalion commander is appointed in your place. They give you a desk job.

Some nights you still see Blackmount's ridge in your dreams.

*To lead a team into battle, first they have to believe in you.*`}
}};
})();
