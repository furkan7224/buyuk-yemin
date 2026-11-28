/* EFSANE BİRLİK · English layer (logic lives in st2_efsane.js) */
(function(){
TALE_EN.efsane={
meta:{ti:'Legendary Company',genre:'Drama · War',sub:'The company nobody wants. The bridge nobody can hold.',
 pitch:'You take command of the "Cursed Company". A forty-tank division is on its way and you must hold the bridge for seventy-two hours. But thousands of civilians are walking towards the bridge too, and HQ\'s order is clear: if you can\'t hold it, blow it. This company has already paid once for its conscience. This time, the decision is yours.',
 chapters:[{ti:'The Cursed Company',sub:'Soldiers nobody believes in'},{ti:'Day One',sub:'Tanks and a sniper'},{ti:'The Crowd',sub:'The 18:00 order'},{ti:'The Siege',sub:'Ammunition runs out'},{ti:'The Last Morning',sub:'Hour seventy-two'}],
 statDefs:[['moral','Morale','var(--acc)'],['muhimmat','Ammo','var(--red)'],['saygi','Respect','var(--blue)']]},
medal:'Stonebridge Gold Medal',
end:{efsane:'Legend',sonduras:'Last Stand',geri:'Retreat',kul:'Ashes',dagilma:'Collapse'},
scenes:{
a1:{ti:'Stonebridge',b:`You reach Stonebridge at sunset. A two-hundred-year-old stone bridge over the Sarp River. The last intact crossing linking the east of the country to the west.

Waiting for you is *3rd Company*. Sixty-four soldiers. The rest of the army has another name for them: *the Cursed Company.*

A year ago they lost a bridge at Sarıçay. Their commander, Captain Kaya, was court-martialled and died in prison. Since then every lieutenant sent to the company has either requested a transfer or left wounded.

One man comes out to meet you: *Master Sergeant Hızır Demirtaş.* Fifty-two, thirty years in uniform. He salutes, but his eyes don't smile.

— Welcome, Lieutenant. Our last lieutenant lasted three days. They've opened a betting pool on you.

Behind him, in the trenches, soldiers are playing cards. Nobody looks up at you.`,
 ch:['Sound assembly at once. Show who you are from the start.','Take Hızır aside: "Tell me about this company."','Sit down with the soldiers and play a hand yourself.']},
a2:{ti:'The Arches',b:(st,fl)=>`${fl.hizirTalk?'Hızır lights a cigarette. "They\'re good soldiers, Lieutenant. But they don\'t believe anyone anymore." Then he takes you to the bridge.\n\n':''}Explosives laid by the engineers sit on the bridge piers. *Private Emre* is checking the cables; the company calls him "Professor", he dropped out of civil engineering to come here.

— Forty kilos on three piers, Lieutenant. Press one button and two hundred years go into the river in ten seconds.

Up on the hill, among the rocks, a pair of binoculars glints: *Sergeant Zeynep Aral*, the company sniper. She is watching the road to the east, the road the enemy will come by.

You must decide how to set up the defence.`,
 ch:['Dig trenches on the east bank, in front of the bridge. Hold the road from there.','Pull back to the west bank. Keep the bridge under fire from across.','Mine the road, and let Zeynep cover it from the hill.']},
a3:{ti:'The Probe',b:(st,fl)=>`Midnight. Zeynep's voice on the radio:

— Two armoured cars, on the road. Recon. They're probing us.

Lights off, they creep closer. ${fl.mines?'Three hundred metres to the minefield.':fl.fwd?'Four hundred metres to the east trenches.':'Five hundred metres to the east end of the bridge.'}

The soldiers are looking at you. This is your first test with this company.`,
 ch:['Hold fire. Let them come close, then ambush them.','Zeynep fires at will: drivers first.','Don\'t fire at all. Don\'t let them see your positions.']},
a4:{ti:'Sarıçay',b:(st,fl)=>`${fl.firstWin?'Both cars are burning. For the first time you hear laughter in the trenches.':fl.hidden?'The cars come as far as the bridge and turn back. You don\'t know what they saw.':'The cars pull back. The first encounter is a draw.'}

Towards dawn Hızır sits down next to you. After a long silence he speaks:

— You want to know about Sarıçay, I know. I'll tell you. There were three hundred civilians on the bridge. Women, children. HQ said "Blow it." Captain Kaya didn't. The civilians got across, but so did the enemy tanks. HQ called us "the company that lost the bridge". They put Kaya on trial.

He stubs out his cigarette.

— This company isn't cursed, Lieutenant. This company is paying for its conscience.`,
 ch:['"Kaya did the right thing."','"Orders are orders, Master Sergeant. That\'s how it will be here."','Say nothing. Just listen.']},
a5:{ti:'72 Hours',b:(st,fl)=>`At dawn the radio crackles. *Colonel Sezer*, HQ:

— Lieutenant, listen. Vaskar's 4th Armoured Division is on the move. Forty tanks, two infantry regiments. Their target is your bridge.

A moment of silence.

— Our reinforcements can be there in seventy-two hours. Until then, not one tank crosses that bridge. If you can't hold it, blow it. Understood?

— Understood, sir.

— One more thing. There's a refugee column ahead of the division. Thousands of civilians. They're walking towards your bridge.

The radio goes dead. You and Hızır look at each other. You are both thinking the same thing.

*Sarıçay.*`,
 ch:['Continue']},
b1:{ti:'Preparation',b:`The division's vanguard will be here by noon. You have six hours and sixty-four soldiers. You can't do everything.

Hızır reads the list:

— The trenches are shallow. We have twelve anti-tank rockets. Two crates of mines. There's an abandoned petrol station in the village. And the Professor has an idea.

Emre jumps in eagerly:

— East of the bridge the road runs between two rocks. If we mine it there, the first tank blocks the road and the rest are stuck.`,
 ch:['Deepen the trenches. Protect your soldiers first.','Emre\'s plan: mines between the rocks.','Collect fuel and bottles from the petrol station. Make Molotovs.']},
b2:{ti:'Noon',b:(st,fl)=>`At 12:10 the first shell lands in the river. Then another. Then the ground starts to shake.

Six tanks with infantry behind them, coming from the east. ${fl.choke?'The moment the first tank enters the gap between the rocks, Emre\'s mine goes off. The tank blocks the road; the ones behind stop.':fl.trench?'In the deep trenches your soldiers ride out the shelling without a single loss.':fl.molotov?'The bottles are ready. But the tanks aren\'t in range yet.':'The shelling pounds the trenches.'}

Radio operator *Corporal Can* shouts:

— Lieutenant, the lead tank is three hundred metres from the bridge!`,
 ch:['Can and Emre go round by the side road and hit the tank with a rocket.','Zeynep takes out the officers. A headless attack falls apart.','Let the tanks come close and meet them with Molotovs.'],
 why:[null,null,'You didn\'t prepare Molotovs']},
b3:{ti:'The Bullet',b:(st,fl)=>`${fl.canHurt?'Can was hit in the arm, but the tank pulled back. The attack was beaten off, at a heavy price.':'The attack was beaten off. Two tanks are burning on the east road.'}

In the afternoon, a new problem: a sniper is firing from the ruined village on the opposite slope. You have lost two soldiers. Nobody can raise their head out of the trench.

Zeynep crawls over to you:

— Lieutenant, he's mine. Once it's dark I'll go into the village. Alone. I'll find him.

Hızır frowns:

— She shouldn't go alone.`,
 ch:['Let Zeynep go. She\'s the best.','Hızır goes with her. Two pairs of eyes are better than one.','Risk no one. Throw smoke and change positions.']},
b4:{ti:'First Lights',b:(st,fl)=>`${fl.zeynepHero?'At midnight, a single shot. Then Zeynep\'s voice on the radio: "Done." The company calls her "Eagle" now.':fl.zeynepHurt?'They bring Zeynep back wounded in the shoulder. She didn\'t get the sniper. She refuses to hand her rifle to anyone else.':fl.hizirHurt?'The sniper is silenced, but Hızır is wounded in the leg. "A scratch," he says. It isn\'t.':'All night the sniper fires now and then.'}

02:00. Hundreds of small lights appear on the road to the east. Torches. Candles. Headlights.

The refugees are coming.

The first to reach the bridge is an old man with his grandson in his arms. Behind him, a crowd. All of them keep looking back in fear.

Hızır leans to your ear:

— The enemy slips men in among them, Lieutenant. They always do.`,
 ch:['Open the bridge. Set up a checkpoint and let everyone through.','Open the bridge, but search everyone one by one.','Close the bridge. You can\'t take the risk.']},
c1:{ti:'18:00',b:(st,fl)=>`${fl.spyCaught?'In the search you found a small radio sewn into the lining of a man\'s coat. An artillery spotter. He was going to send your positions\' coordinates.\n\n':''}${fl.closed?'Thousands of people have piled up at the end of the bridge. They are shouting, begging. Your soldiers try not to look at you.\n\n':''}Day two, noon. Colonel Sezer is on the radio, his voice hard:

— Lieutenant, the division's main force is massing opposite you. They'll attack tonight. Blow the bridge at 18:00 this evening and withdraw west.

You look at your watch. You work out the column. At 18:00 there will still be at least two thousand people on the bridge.

Hızır says nothing. He just waits. He remembers what another commander did at this same radio a year ago.`,
 ch:['"Order understood, sir."','"I want six more hours. Let the civilians cross, I\'ll hold the bridge."','Switch off the radio. "Connection lost, sir."']},
c2:{ti:'Buying Time',b:(st,fl)=>`${fl.extended?'A long silence. Then Sezer: "Six hours. Not a minute more. And if a single tank gets across, you\'ll join Kaya."':fl.argued?'"No, Lieutenant. 18:00." The radio goes dead.':fl.defy?'Your soldiers see what you did. Hızır nods. Something changes in the company.':fl.obey?'Emre goes to check the detonators. Hızır turns his back.':''}

Whatever you decide, you have to slow the enemy down. If the division advances, it will crush the tail of the column.

You look at the map. There are three options.`,
 ch:['Night raid with Hızır: burn the enemy\'s fuel trucks.','Emre blows the pass to the east and closes it.','Use the company\'s trucks to carry refugees. Speed up the column.']},
c3:{ti:'On the Bridge',b:(st,fl)=>`${fl.fuelHit?'The night sky turns orange. The division\'s fuel trucks are burning. That will stop them for at least a day.':fl.pass?'The rocks on both sides of the pass come down onto the road. The tanks will have to go round.':fl.trucks?'The truck beds are full of children. The column speeds up.':'The raid failed. Three soldiers didn\'t come back.'}

${fl.spyCaught?'All night the enemy artillery fires at random, unable to find a target.':fl.closed?'In the end you have to open the bridge; the crowd was about to break through the checkpoint.':'At midnight the enemy artillery hits the checkpoint dead on. Someone gave them the coordinates. There are casualties among civilians and soldiers.'}

17:40. ${fl.extended?'The extension runs out at midnight.':'Twenty minutes to 18:00.'}

Emre is at the detonator. His hands are shaking. There are six hundred people on the bridge; hundreds more are coming behind them. In the east, the dust of the tanks rises on the horizon.

— Awaiting orders, Lieutenant.`,
 ch:['"Blow it."','"Wait. We hold the bridge until the last civilian is across."']},
d1:{ti:'The East Bank',b:(st,fl)=>`The last civilian crosses the bridge at 03:00. A young woman with a baby in her arms. She turns, looks at your soldiers and says only, "God bless you."

Then the division attacks.

You fight on the east bank all night. ${fl.fuelHit||fl.pass?'The enemy comes slowly and scattered; the time you bought pays off.':'The enemy comes at full strength.'} By dawn half the trenches are destroyed and the ammunition is almost gone.

Hızır comes over${fl.hizirHurt?', dragging his leg':''}:

— Lieutenant. In Gölbaşı village the enemy has an ammunition dump. Twenty guards. If we go tonight…`,
 ch:['Raid the dump with Hızır.','Blow the bridge and withdraw west. The civilians are safe; that\'s enough.','Stay in position. Count every round.']},
d2:{ti:'The Wolves',b:(st,fl)=>`${fl.depot?'You come back from the dump with crates of rockets and ammunition on your backs. The soldiers shout for joy.':fl.hizirDead?'Hızır doesn\'t come back from the raid. The last time you saw him, he had stayed behind to cover you and a wounded private. In his pocket you find a letter. On the envelope, one word: "To my Lieutenant."\n\n"I couldn\'t save Kaya. Save yourself. These kids aren\'t cursed."':'All day the enemy repeats the attack. After every assault, fewer soldiers are left standing.'}

At the start of the third night the soldiers gather round the fire. There are forty-one of you left. Someone starts humming the old company march. Then another.

For the first time since Sarıçay they call themselves by their old name: *the Wolves.*

They are all looking at you. They are waiting for you to say something.`,
 ch:['"They wrote Sarıçay for us. We will write Stonebridge ourselves."','"Whoever wants to leave can go. I won\'t blame anyone."','Say nothing. Join the march.']},
e1:{ti:'Hour Seventy-Two',b:(st,fl)=>`${fl.freeChoice?'Nobody leaves. One private says, "Where would I go, Lieutenant? This is home."\n\n':''}The last morning. Six hours until the reinforcements arrive.

The division gathers one last time: twenty tanks, a regiment of infantry behind them. This time they will all come at once.

Emre holds the detonator:

— Lieutenant, I have an idea. We let the tanks onto the bridge. When they're right in the middle, I blow it. We take two into the river, the rest are stuck on the other side.

Can looks up from the radio:

— But HQ said they'll need the bridge for the counter-attack when the reinforcements arrive. If it stays intact, we turn the war around.

Zeynep loads her rifle. The final decision is yours.`,
 ch:['Keep the bridge standing. Defend the east bank to the last round.','Emre\'s plan: draw the tanks onto the bridge and blow it in the middle.','Blow it now and withdraw. Keep your remaining soldiers alive.']},
e2:{ti:'Dust Cloud',b:(st,fl)=>`${fl.intact?'For four hours you hold the east end of the bridge. One tank reaches the middle of the arch; Zeynep stops it with a single shot through the driver\'s vision slit. The others are jammed behind the burning tank.':'When the first two tanks reach the middle of the bridge, Emre presses the button. Two hundred years of stone sinks into the river with the tanks. The division, stuck on the far bank, cannot advance.'}

09:12. A rumble comes from the west. First helicopters, then a long armoured column.

The reinforcements are here. Seventy-two hours have passed.

Colonel Sezer's voice comes over the radio. This time it sounds different:

— Lieutenant… is the bridge still yours?`,
 ch:['"The bridge belongs to the Wolves, sir."']},
end_efsane:{b:(st,fl)=>`${fl.intact?'The reinforcements launch their counter-attack across the bridge you held. Within a week the Vaskar division is pushed back over the border.':'The reinforcements cross three days later on a temporary bridge designed by Emre. Stonebridge is gone, but so is the division.'}

Twelve thousand people from the refugee column reached the west safely. The papers call them "the children of Stonebridge".

A month later there is a ceremony in the capital. A ribbon is tied to 3rd Company's colours. Then an officer steps up to the podium and reads a long-awaited decision: Captain Kaya's conviction has been overturned. The Sarıçay file has been reopened.

${fl.hizirDead?'You carry Hızır\'s letter in your pocket. At the ceremony you hold the colours in his place.':'Hızır holds the colours at the ceremony. He turns to you and winks. For the first time in thirty years.'}

The rest of the army has a new name for the company now.

*The Legendary Company.*`},
end_sonduras:{b:(st,fl)=>`The last assault swallows the east end of the bridge. An explosion throws you to the ground. The sky spins, the sounds fade.

The last thing you hear is Emre shouting and the roar of the bridge's stones collapsing.

The reinforcements arrive two hours later. The bridge is gone, but the division didn't get across. On the west bank, not forty-one but nineteen Wolves are alive.

They bury you on a small hill by the river. ${fl.hizirDead?'Next to Hızır.':'Hızır stands at the grave for an hour without moving.'} The soldiers carve a sentence into the headstone with their own hands:

*"They thought we were cursed. He believed in us."*

Twelve thousand people from the refugee column were saved. None of them knows your name. But every year on that day, someone leaves flowers on the hill.`},
end_geri:{b:(st,fl)=>`Emre presses the button. Stonebridge collapses into the river with a muffled roar. The civilians crossed long ago.

You withdraw west. Behind you the division halts at the riverbank; without the bridge it can't advance. But the crossing needed for a counter-attack is gone too. The war will drag on for months.

The HQ report contains one sentence: "3rd Company abandoned its position before the ordered time."

The company is "Cursed" again. But you know: this time nobody was left behind. Not the civilians, not the soldiers.

${fl.hizirDead?'Hızır\'s letter is in your pocket.':'Hızır walks beside you. "Kaya would have done the same," he says. Whether that\'s good or bad, he doesn\'t say.'}

*You didn't become a legend. But you are alive.*`},
end_kul:{b:(st,fl)=>`Emre hesitates for a moment. Then he closes his eyes and presses the button.

Hours later you still hear that sound.

The division stays on the far side of the river. Colonel Sezer congratulates you over the radio. He says the mission was accomplished. The report mentions civilian casualties in a single line.

That night Emre disappears from the company. Three days later they find him sitting on the riverbank by the ruins of the bridge.

${fl.strict?'Hızır never calls you "my Lieutenant" again. Just "Commander".':'Hızır says only one thing to you: "Kaya didn\'t do this. You did."'}

A year later a new lieutenant arrives at the company. The soldiers are playing cards; nobody looks up.

*The company is still cursed. And now, the reason is you.*`},
end_dagilma:{b:`One morning you wake up and half the trenches are empty.

The soldiers left quietly in the night. Some went west, some who knows where. Those who remain won't even look at you.

Hızır comes to you one last time:

— You couldn't give them a reason, Lieutenant. A man doesn't die for something he doesn't believe in.

That noon the division reaches the bridge. Emre presses the detonator, but too late. Three tanks are already across.

The court martial lasts a month. The file's cover bears a familiar title: *3rd Company.*

*The curse has won once again.*`}
}};
})();
