/* EFSANE BİRLİK · capa en español */
(function(){
TALE_ES.efsane={
meta:{ti:'Compañía Legendaria',genre:'Drama · Guerra',sub:'La compañía que nadie quiere. El puente que nadie puede sostener.',
 pitch:'Asumes el mando de la "Compañía Maldita". Una división de cuarenta tanques está en camino y debes sostener el puente setenta y dos horas. Pero miles de civiles también caminan hacia el puente, y la orden del cuartel es clara: si no puedes sostenerlo, vuélalo. Esta compañía ya pagó una vez por su conciencia. Esta vez, la decisión es tuya.',
 chapters:[{ti:'La Compañía Maldita',sub:'Soldados en los que nadie cree'},{ti:'Primer día',sub:'Tanques y un francotirador'},{ti:'La multitud',sub:'La orden de las 18:00'},{ti:'El asedio',sub:'Se acaba la munición'},{ti:'La última mañana',sub:'La hora setenta y dos'}],
 statDefs:[['moral','Moral','var(--acc)'],['muhimmat','Munición','var(--red)'],['saygi','Respeto','var(--blue)']]},
medal:'Medalla de Oro de Puentepiedra',
end:{efsane:'Leyenda',sonduras:'Última resistencia',geri:'Retirada',kul:'Cenizas',dagilma:'Desbandada'},
scenes:{
a1:{ti:'Puentepiedra',b:`Llegas a Puentepiedra al atardecer. Un puente de piedra de doscientos años sobre el río Sarp. El último paso intacto que une el este del país con el oeste.

Te espera la *3.ª Compañía*. Sesenta y cuatro soldados. El resto del ejército les tiene otro nombre: *la Compañía Maldita.*

Hace un año perdieron un puente en Sarıçay. Su comandante, el capitán Kaya, fue llevado a consejo de guerra y murió en prisión. Desde entonces, todos los tenientes enviados a la compañía han pedido el traslado o se han ido heridos.

Sale a recibirte un solo hombre: el *brigada Hızır Demirtaş.* Cincuenta y dos años, treinta de servicio. Te saluda, pero sus ojos no sonríen.

— Bienvenido, mi teniente. Nuestro último teniente duró tres días. Han abierto apuestas sobre usted.

Detrás, en las trincheras, los soldados juegan a las cartas. Nadie levanta la vista.`,
 ch:['Toca formación de inmediato. Muestra desde el principio quién eres.','Llévate a Hızır aparte: "Háblame de esta compañía."','Siéntate con los soldados y juega una mano tú también.']},
a2:{ti:'Los arcos',b:(st,fl)=>`${fl.hizirTalk?'Hızır enciende un cigarrillo. "Son buenos soldados, mi teniente. Pero ya no creen en nadie." Luego te lleva al puente.\n\n':''}En los pilares del puente hay explosivos colocados por los zapadores. El *soldado Emre* revisa los cables; en la compañía le llaman "Profesor", dejó a medias Ingeniería Civil para venir.

— Cuarenta kilos en tres pilares, mi teniente. Pulsa un botón y doscientos años acaban en el río en diez segundos.

Arriba, entre las rocas, brillan unos prismáticos: la *sargento Zeynep Aral*, la francotiradora de la compañía. Vigila la carretera del este, por donde llegará el enemigo.

Debes decidir cómo montar la defensa.`,
 ch:['Cava trincheras en la orilla este, delante del puente. Sostén la carretera desde allí.','Retírate a la orilla oeste. Mantén el puente bajo fuego desde enfrente.','Mina la carretera y que Zeynep la cubra desde la colina.']},
a3:{ti:'El tanteo',b:(st,fl)=>`Medianoche. La voz de Zeynep por radio:

— Dos blindados en la carretera. Reconocimiento. Nos están tanteando.

Con las luces apagadas, se acercan despacio. ${fl.mines?'Faltan trescientos metros para el campo de minas.':fl.fwd?'Faltan cuatrocientos metros para las trincheras del este.':'Faltan quinientos metros para el extremo este del puente.'}

Los soldados te miran. Es tu primera prueba con esta compañía.`,
 ch:['Alto el fuego. Déjalos acercarse y tiéndeles una emboscada.','Zeynep, fuego a discreción: primero los conductores.','No disparéis. Que no vean vuestras posiciones.']},
a4:{ti:'Sarıçay',b:(st,fl)=>`${fl.firstWin?'Los dos blindados arden. Por primera vez oyes una carcajada en las trincheras.':fl.hidden?'Los blindados llegan hasta el puente y dan media vuelta. No sabes qué han visto.':'Los blindados se retiran. Primer encuentro: empate.'}

De madrugada Hızır se sienta a tu lado. Tras un largo silencio, habla:

— Quiere saber lo de Sarıçay, lo sé. Se lo cuento. Había trescientos civiles en el puente. Mujeres, niños. El cuartel dijo "Volad". El capitán Kaya no lo voló. Los civiles cruzaron, pero los tanques enemigos también. El cuartel nos llamó "la compañía que perdió el puente". A Kaya lo juzgaron.

Apaga el cigarrillo.

— Esta compañía no está maldita, mi teniente. Esta compañía está pagando por su conciencia.`,
 ch:['"Kaya hizo lo correcto."','"Las órdenes son órdenes, brigada. Aquí será así."','No digas nada. Solo escucha.']},
a5:{ti:'72 horas',b:(st,fl)=>`Al amanecer la radio chisporrotea. El *coronel Sezer*, desde el cuartel:

— Teniente, escuche. La 4.ª División Acorazada de Vaskar está en marcha. Cuarenta tanques, dos regimientos de infantería. Su objetivo es su puente.

Un momento de silencio.

— Nuestros refuerzos pueden llegar en setenta y dos horas. Hasta entonces, ni un solo tanque cruza ese puente. Si no puede sostenerlo, vuélelo. ¿Entendido?

— Entendido, mi coronel.

— Una cosa más. Delante de la división hay una columna de refugiados. Miles de civiles. Caminan hacia su puente.

La radio se corta. Hızır y tú os miráis. Los dos pensáis lo mismo.

*Sarıçay.*`,
 ch:['Continuar']},
b1:{ti:'Preparativos',b:`La vanguardia de la división estará aquí a mediodía. Tienes seis horas y sesenta y cuatro soldados. No puedes hacerlo todo.

Hızır lee la lista:

— Las trincheras son poco profundas. Tenemos doce cohetes antitanque. Dos cajas de minas. En el pueblo hay una gasolinera abandonada. Y el Profesor tiene una idea.

Emre interviene, entusiasmado:

— Al este del puente la carretera pasa entre dos rocas. Si minamos ahí, el primer tanque bloquea el paso y los de detrás se quedan atascados.`,
 ch:['Profundiza las trincheras. Primero protege a tus soldados.','El plan de Emre: minas entre las rocas.','Recoge combustible y botellas de la gasolinera. Haced cócteles molotov.']},
b2:{ti:'Mediodía',b:(st,fl)=>`A las 12:10 el primer obús cae en el río. Luego otro. Luego la tierra empieza a temblar.

Seis tanques con infantería detrás, desde el este. ${fl.choke?'En cuanto el primer tanque entra entre las rocas, estalla la mina de Emre. El tanque bloquea la carretera; los de detrás se detienen.':fl.trench?'En las trincheras profundas tus soldados aguantan el bombardeo sin bajas.':fl.molotov?'Las botellas están listas. Pero los tanques aún no están a tiro.':'La artillería machaca las trincheras.'}

El radiooperador, el *cabo Can*, grita:

— ¡Mi teniente, el tanque de cabeza está a trescientos metros del puente!`,
 ch:['Can y Emre rodean por el camino lateral y alcanzan el tanque con un cohete.','Zeynep abate a los oficiales. Un ataque sin mando se deshace.','Deja que los tanques se acerquen y recíbelos con molotov.'],
 why:[null,null,'No preparaste cócteles molotov']},
b3:{ti:'La bala',b:(st,fl)=>`${fl.canHurt?'A Can le hirieron en el brazo, pero el tanque se retiró. El ataque fue rechazado, a un precio alto.':'El ataque fue rechazado. Dos tanques arden en la carretera del este.'}

Por la tarde, un problema nuevo: un francotirador dispara desde el pueblo en ruinas de la ladera de enfrente. Has perdido a dos soldados. Nadie puede asomar la cabeza.

Zeynep se arrastra hasta ti:

— Mi teniente, ese es mío. Cuando oscurezca entro en el pueblo. Sola. Lo encontraré.

Hızır frunce el ceño:

— Que no vaya sola.`,
 ch:['Dale permiso a Zeynep. Es la mejor.','Que Hızır vaya con ella. Cuatro ojos ven más que dos.','No arriesgues a nadie. Lanza humo y cambiad de posición.']},
b4:{ti:'Primeras luces',b:(st,fl)=>`${fl.zeynepHero?'A medianoche, un solo disparo. Luego la voz de Zeynep por radio: "Hecho." En la compañía ya la llaman "Águila".':fl.zeynepHurt?'Traen a Zeynep herida en el hombro. No abatió al francotirador. Se niega a darle su fusil a nadie.':fl.hizirHurt?'El francotirador ha callado, pero Hızır está herido en la pierna. "Un rasguño", dice. No lo es.':'Toda la noche el francotirador dispara de vez en cuando.'}

Las 02:00. En la carretera del este aparecen cientos de lucecitas. Linternas. Velas. Faros.

Llegan los refugiados.

El primero en llegar al puente es un anciano con su nieto en brazos. Detrás, una multitud. Todos miran atrás con miedo.

Hızır se inclina hacia tu oído:

— El enemigo mete hombres entre ellos, mi teniente. Siempre lo hace.`,
 ch:['Abre el puente. Monta un control y que pasen todos.','Abre el puente, pero registra a todos uno por uno.','Cierra el puente. No puedes arriesgarte.']},
c1:{ti:'Las 18:00',b:(st,fl)=>`${fl.spyCaught?'En el registro encontrasteis una pequeña radio cosida al forro del abrigo de un hombre. Un observador de artillería. Iba a enviar las coordenadas de vuestras posiciones.\n\n':''}${fl.closed?'Miles de personas se han amontonado a la entrada del puente. Gritan, suplican. Tus soldados intentan no mirarte.\n\n':''}Segundo día, mediodía. El coronel Sezer por radio, con voz dura:

— Teniente, el grueso de la división se concentra frente a usted. Atacarán esta noche. Vuele el puente hoy a las 18:00 y retírese al oeste.

Miras el reloj. Calculas la columna. A las 18:00 todavía habrá al menos dos mil personas sobre el puente.

Hızır no dice nada. Solo espera. Recuerda lo que hizo otro comandante junto a esta misma radio hace un año.`,
 ch:['"Orden recibida, mi coronel."','"Pido seis horas más. Que crucen los civiles, yo sostengo el puente."','Apaga la radio. "Se ha perdido la conexión, mi coronel."']},
c2:{ti:'Ganar tiempo',b:(st,fl)=>`${fl.extended?'Un largo silencio. Luego Sezer: "Seis horas. Ni un minuto más. Y si cruza un solo tanque, acabará como Kaya."':fl.argued?'"No, teniente. A las 18:00." La radio se corta.':fl.defy?'Tus soldados ven lo que has hecho. Hızır asiente. Algo cambia en la compañía.':fl.obey?'Emre va a revisar los detonadores. Hızır te da la espalda.':''}

Decidas lo que decidas, tienes que frenar al enemigo. Si la división avanza, aplastará la cola de la columna.

Miras el mapa. Hay tres opciones.`,
 ch:['Incursión nocturna con Hızır: quemad los camiones de combustible enemigos.','Que Emre vuele el desfiladero del este y lo cierre.','Usa los camiones de la compañía para llevar refugiados. Acelera la columna.']},
c3:{ti:'Sobre el puente',b:(st,fl)=>`${fl.fuelHit?'El cielo nocturno se tiñe de naranja. Arden los camiones de combustible de la división. Eso los detendrá al menos un día.':fl.pass?'Las rocas a ambos lados del desfiladero caen sobre la carretera. Los tanques tendrán que rodear.':fl.trucks?'Las cajas de los camiones van llenas de niños. La columna acelera.':'La incursión fracasó. Tres soldados no volvieron.'}

${fl.spyCaught?'Toda la noche la artillería enemiga dispara al azar, sin encontrar blanco.':fl.closed?'Al final tienes que abrir el puente; la multitud estaba a punto de romper el control.':'A medianoche la artillería enemiga acierta de lleno en el control. Alguien les dio las coordenadas. Hay bajas entre civiles y soldados.'}

Las 17:40. ${fl.extended?'La prórroga termina a medianoche.':'Faltan veinte minutos para las 18:00.'}

Emre está junto al detonador. Le tiemblan las manos. Hay seiscientas personas sobre el puente; detrás vienen cientos más. Al este, el polvo de los tanques se alza en el horizonte.

— Espero órdenes, mi teniente.`,
 ch:['"Vuélalo."','"Espera. Sostendremos el puente hasta que cruce el último civil."']},
d1:{ti:'La orilla este',b:(st,fl)=>`El último civil cruza el puente a las 03:00. Una mujer joven con un bebé en brazos. Se vuelve, mira a tus soldados y solo dice: "Que Dios os lo pague."

Entonces ataca la división.

Lucháis toda la noche en la orilla este. ${fl.fuelHit||fl.pass?'El enemigo llega lento y disperso; el tiempo ganado da fruto.':'El enemigo llega con todas sus fuerzas.'} Al amanecer, la mitad de las trincheras están destruidas y la munición casi agotada.

Hızır se acerca${fl.hizirHurt?', arrastrando la pierna':''}:

— Mi teniente. En el pueblo de Gölbaşı el enemigo tiene un depósito de munición. Veinte guardias. Si vamos esta noche…`,
 ch:['Asalta el depósito con Hızır.','Vuela el puente y retírate al oeste. Los civiles se han salvado; basta.','Quédate en la posición. Cuenta cada bala.']},
d2:{ti:'Los Lobos',b:(st,fl)=>`${fl.depot?'Volvéis del depósito con cajas de cohetes y munición a la espalda. Los soldados gritan de alegría.':fl.hizirDead?'Hızır no vuelve de la incursión. La última vez que lo viste, se había quedado atrás para cubrirte a ti y a un soldado herido. En su bolsillo encuentras una carta. En el sobre, una sola palabra: "A mi teniente."\n\n"No pude salvar a Kaya. Sálvese usted. Estos chicos no están malditos."':'Todo el día el enemigo repite el ataque. Tras cada asalto, quedan menos soldados en pie.'}

Al comienzo de la tercera noche los soldados se reúnen alrededor del fuego. Quedáis cuarenta y uno. Alguien empieza a tararear la vieja marcha de la compañía. Luego otro.

Por primera vez desde Sarıçay se llaman por su antiguo nombre: *los Lobos.*

Todos te miran. Esperan que digas algo.`,
 ch:['"Sarıçay nos lo escribieron otros. Puentepiedra lo escribiremos nosotros."','"Quien quiera irse, que se vaya. No culparé a nadie."','No digas nada. Únete a la marcha.']},
e1:{ti:'La hora setenta y dos',b:(st,fl)=>`${fl.freeChoice?'Nadie se va. Un soldado dice: "¿Adónde voy a ir, mi teniente? Esto es mi casa."\n\n':''}La última mañana. Faltan seis horas para que lleguen los refuerzos.

La división se reúne por última vez: veinte tanques y un regimiento de infantería detrás. Esta vez vendrán todos a la vez.

Emre sujeta el detonador:

— Mi teniente, tengo una idea. Dejamos que los tanques entren en el puente. Cuando estén justo en el centro, lo vuelo. Mandamos dos al río y el resto se queda al otro lado.

Can levanta la vista de la radio:

— Pero el cuartel dijo que, cuando lleguen los refuerzos, necesitarán el puente para el contraataque. Si sigue en pie, le damos la vuelta a la guerra.

Zeynep carga su fusil. La decisión final es tuya.`,
 ch:['Mantén el puente en pie. Defiende la orilla este hasta la última bala.','El plan de Emre: atrae a los tanques al puente y vuélalo en el centro.','Vuélalo ahora y retírate. Mantén vivos a los soldados que te quedan.']},
e2:{ti:'Nube de polvo',b:(st,fl)=>`${fl.intact?'Durante cuatro horas resistís en el extremo este del puente. Un tanque llega hasta el centro del arco; Zeynep lo detiene con un solo disparo por la mirilla del conductor. Los demás quedan atascados tras el tanque en llamas.':'Cuando los dos primeros tanques llegan al centro del puente, Emre pulsa el botón. Doscientos años de piedra se hunden en el río con los tanques. La división, atrapada en la otra orilla, no puede avanzar.'}

Las 09:12. Del oeste llega un estruendo. Primero helicópteros, luego una larga columna acorazada.

Han llegado los refuerzos. Han pasado setenta y dos horas.

La voz del coronel Sezer llega por radio. Esta vez suena distinta:

— Teniente… ¿el puente sigue siendo suyo?`,
 ch:['"El puente es de los Lobos, mi coronel."']},
end_efsane:{b:(st,fl)=>`${fl.intact?'Los refuerzos lanzan el contraataque cruzando el puente que sostuviste. En una semana, la división de Vaskar es expulsada más allá de la frontera.':'Los refuerzos cruzan tres días después por un puente provisional diseñado por Emre. Puentepiedra ya no existe, pero la división tampoco.'}

Doce mil personas de la columna de refugiados llegaron sanas y salvas al oeste. Los periódicos los llaman "los hijos de Puentepiedra".

Un mes después hay una ceremonia en la capital. Se ata una cinta a la bandera de la 3.ª Compañía. Luego un oficial sube al estrado y lee una decisión largamente esperada: se anula la condena del capitán Kaya. Se reabre el expediente de Sarıçay.

${fl.hizirDead?'Llevas la carta de Hızır en el bolsillo. En la ceremonia, sostienes la bandera en su lugar.':'Hızır sostiene la bandera en la ceremonia. Se vuelve hacia ti y te guiña un ojo. Por primera vez en treinta años.'}

El resto del ejército ya llama a la compañía de otra forma.

*La Compañía Legendaria.*`},
end_sonduras:{b:(st,fl)=>`El último asalto engulle el extremo este del puente. Una explosión te tira al suelo. El cielo da vueltas, los sonidos se alejan.

Lo último que oyes es el grito de Emre y el estruendo de las piedras del puente al derrumbarse.

Los refuerzos llegan dos horas después. El puente ya no existe, pero la división no cruzó. En la orilla oeste no quedan cuarenta y uno, sino diecinueve Lobos con vida.

Te entierran en una pequeña colina junto al río. ${fl.hizirDead?'Al lado de Hızır.':'Hızır permanece una hora junto a la tumba sin moverse.'} Los soldados graban con sus propias manos una frase en la lápida:

*"Nos creían malditos. Él creyó en nosotros."*

Se salvaron doce mil personas de la columna de refugiados. Ninguna sabe tu nombre. Pero cada año, ese día, alguien deja flores en la colina.`},
end_geri:{b:(st,fl)=>`Emre pulsa el botón. Puentepiedra se derrumba en el río con un estruendo sordo. Los civiles cruzaron hace mucho.

Os retiráis al oeste. Detrás, la división se detiene en la orilla; sin puente no puede avanzar. Pero tampoco existe ya el paso necesario para el contraataque. La guerra se alargará meses.

El informe del cuartel contiene una frase: "La 3.ª Compañía abandonó la posición antes del plazo ordenado."

La compañía vuelve a ser la "Maldita". Pero tú lo sabes: esta vez nadie se quedó atrás. Ni los civiles ni los soldados.

${fl.hizirDead?'La carta de Hızır está en tu bolsillo.':'Hızır camina a tu lado. "Kaya habría hecho lo mismo", dice. No dice si eso es bueno o malo.'}

*No llegasteis a ser leyenda. Pero estáis vivos.*`},
end_kul:{b:(st,fl)=>`Emre duda un instante. Luego cierra los ojos y pulsa el botón.

Horas después sigues oyendo ese sonido.

La división se queda al otro lado del río. El coronel Sezer te felicita por radio. Dice que la misión se ha cumplido con éxito. El informe menciona las bajas civiles en una sola línea.

Esa noche Emre desaparece de la compañía. Tres días después lo encuentran sentado en la orilla, junto a las ruinas del puente.

${fl.strict?'Hızır nunca vuelve a llamarte "mi teniente". Solo "comandante".':'Hızır solo te dice una cosa: "Kaya no hizo esto. Lo hizo usted."'}

Un año después llega un nuevo teniente a la compañía. Los soldados juegan a las cartas; nadie levanta la vista.

*La compañía sigue maldita. Y ahora la razón eres tú.*`},
end_dagilma:{b:`Una mañana te despiertas y la mitad de las trincheras están vacías.

Los soldados se marcharon en silencio por la noche. Unos al oeste, otros quién sabe adónde. Los que quedan ni siquiera te miran.

Hızır se acerca por última vez:

— No supo darles un motivo, mi teniente. Nadie muere por algo en lo que no cree.

Ese mediodía la división llega al puente. Emre pulsa el detonador, pero demasiado tarde. Tres tanques ya han cruzado.

El consejo de guerra dura un mes. En la portada del expediente hay un título conocido: *3.ª Compañía.*

*La maldición ha vuelto a ganar.*`}
}};
})();
