/* ESİR · capa en español (la lógica está en st2_esir.js) */
(function(){
TALE_ES.esir={
meta:{ti:'Cautivo',genre:'Supervivencia · Fuga',sub:'Alguien os vendió. Y está muy cerca.',
 pitch:'Tu equipo cae en una trampa durante un reconocimiento nocturno y es capturado. El interrogador conoce vuestros nombres, vuestras familias, vuestra ruta. El piloto que os ayuda en la celda sabe demasiado. Un canal, cuatro minutos de oscuridad y un río helado. Tú decides en quién confiar.',
 chapters:[{ti:'Emboscada',sub:'Un convoy vacío y un indicativo conocido'},{ti:'Interrogatorio',sub:'Las preguntas educadas de Rehn'},{ti:'El plan',sub:'Cuatro minutos de oscuridad'},{ti:'Fuga',sub:'El canal y los reflectores'},{ti:'Agua Negra',sub:'Los últimos cien metros'}],
 statDefs:[['saglik','Salud','var(--green)'],['moral','Moral','var(--acc)'],['bag','Unión','var(--blue)']]},
medal:'Medalla Voluntad de Hierro',
end:{eve:'Regreso a casa',bedel:'El precio',kirli:'Libertad sucia',anlasma:'La oferta de Rehn',karanlik:'Oscuridad'},
scenes:{
p1:{ti:'02:40',b:`Estás al pie de la Cresta del Águila. La frontera está a seiscientos metros y la noche es tan silenciosa que oyes tu propia respiración.

La misión es sencilla: vigilar el valle tras la cresta, contar vehículos y volver antes del amanecer. Entrar en combate está terminantemente prohibido.

Detrás de ti van dos hombres. El *cabo Selim Kara* lleva dieciséis años de uniforme; guarda en el bolsillo un dibujo de su hija Elif. El *soldado Mert Aydın* tiene veinte años, es el radiooperador y esta es su primera misión nocturna.

Selim se acerca y susurra:

— Sargento, los pájaros se han callado. A esta hora siempre cantan.

Hay dos caminos. El lecho del arroyo es oculto pero lento. El sendero de la cresta es rápido, pero quedarás expuesto a la luz de la luna.`,
 ch:['Avanza por el lecho del arroyo. Lento pero invisible.','Toma el sendero de la cresta. Llegar pronto, volver pronto.','Confía en el instinto de Selim: esperad diez minutos escuchando.']},
p2:{ti:'Convoy vacío',b:(st,fl)=>`${fl.waited?'Durante diez minutos nada se mueve. Luego, a lo lejos, arranca un motor. Selim asiente: tenía razón.\n\n':''}Al llegar al puesto de observación hay doce camiones en el valle. Motores en marcha, faros encendidos.

Pero con los prismáticos notas algo raro: las cajas están vacías. No hay nadie en las cabinas. Es como si los hubieran alineado allí para que alguien los viera.

Mert está pálido. Sujetando los auriculares, susurra:

— Mi sargento… alguien habló en nuestra frecuencia. Dijo nuestro indicativo. *Águila-3.* Saben quiénes somos.

Es un cebo. Y saben que estáis aquí.`,
 ch:['Retirada inmediata. Sin tocar nada.','Envía un aviso breve al cuartel: "La ruta se ha filtrado."','Fotografía los camiones como prueba.']},
p3:{ti:'Luz',b:(st,fl)=>`${fl.warned?'Tu aviso llega al cuartel. Justo cuando responden "Recibido", el cielo se vuelve blanco.':fl.photo?'Al tomar la última foto, una luz te da en la cara. No es tu flash. Es su bengala.':'Apenas has dado diez pasos cuando el cielo se vuelve blanco.'}

Tres bengalas suben a la vez y la noche se convierte en día. ${fl.route==='dere'?'Estáis dentro del agua del arroyo; las botas pesan y no puedes correr.':fl.route==='sirt'?'Estáis en lo alto de la cresta; no hay ni una roca donde esconderse.':'Estáis al pie de las rocas; la espera os ha dado unos metros de cobertura.'}

Una ametralladora abre fuego por la izquierda. Las balas pasan por encima de vuestras cabezas. No disparan para acertar, sino para inmovilizaros.

*Os quieren vivos.*

Selim se agarra el hombro: una bala lo ha rozado. Mert está pegado al suelo, con la radio contra el pecho. Tienes tres segundos.`,
 ch:['Mándalos a las rocas y entretén al enemigo con tu fuego.','Arrastraos juntos hasta las rocas.','Suelta el arma y levanta las manos. Morir aquí no tiene sentido.']},
p4:{ti:'La capucha',b:(st,fl)=>`${fl.surrender?'En cuanto levantas las manos, el fuego cesa. Como si lo estuvieran esperando.':fl.covered?'Disparas hasta vaciar el cargador. Selim y Mert alcanzan las rocas, pero detrás de las rocas también están ellos. Alguien te golpea la sien con la culata.':'Llegáis a las rocas, pero detrás espera un equipo con perros. No hay escapatoria.'}

Más de veinte soldados. Perros. Visión nocturna. Esto no era una patrulla cualquiera. Era una trampa preparada durante semanas.

Te ponen un saco áspero en la cabeza. Te arrojan a la caja de un camión. A tu lado oyes la respiración ronca de Selim. ${fl.mertHurt?'A Mert le han dado en la pierna y gime con los dientes apretados.':'Mert tiembla, pero no dice nada.'}

El camión arranca. Solo te queda una cosa: tiempo. Será un viaje largo.`,
 ch:['Susúrrale a Mert: "Pregunten lo que pregunten, di solo tu nombre."','Cuenta los giros del camión y memoriza la ruta.','Busca la herida de Selim y presiónala para cortar la hemorragia.']},
p5:{ti:'Os esperaba',b:(st,fl)=>`${fl.mapKnow?'Izquierda, izquierda, una recta larga, el ruido de un puente, derecha. Cuarenta minutos. Lo grabas todo en tu memoria.\n\n':''}Cuando te quitan el saco estás bajo una bombilla desnuda. Frente a ti hay un hombre con gafas y uniforme planchado. Su voz es suave, casi cortés.

— Soy el mayor Rehn. Bienvenidos.

Abre la carpeta que tiene delante y lee sin mirar:

— Sargento. Cabo Selim Kara. Soldado Mert Aydın, radiooperador, primera misión. Cabo… su Elif empezó el colegio este año, ¿verdad?

Selim deja de respirar.

Rehn sonríe:

— No se sorprendan. Conocía sus nombres dos días antes de que salieran. Alguien me los vendió, sargento. Y esa persona está ahora muy cerca de usted.

La puerta se abre. Te arrastran a un pasillo oscuro.`,
 ch:['Continuar']},
k1:{ti:'Barracón 4',b:(st,fl)=>`Campo de Karataş. Un barracón de piedra con una ventanita enrejada cerca del techo.

Hay alguien más dentro: un hombre de unos cuarenta años, con barba, pero en forma. Te tiende la mano.

— Capitán Arda Tekin. Piloto. Me derribaron hace tres semanas. Bienvenidos… aunque aquí nadie es bienvenido.

Saca un trozo de pan del bolsillo y se lo da a Mert. Os explica cómo funciona el campo: cuándo cambian los guardias, cuál es duro, cuál es viejo y está cansado.

Pero hay cosas que no se te escapan. Un hombre preso desde hace tres semanas tiene las uñas limpias. Sus calcetines son nuevos. Y tiene pan en la mano; aquí nadie guarda el pan, se lo comen enseguida.

${fl.selimOK?'La hemorragia de Selim se ha detenido, pero tiene fiebre.':'La herida de Selim sigue supurando. Tiene la cara gris como la ceniza.'}`,
 ch:['Confía en Arda. Cuéntale quiénes sois y cómo os capturaron.','Sé educado pero habla poco. Observa a Arda.','Primero Selim. Rómpete la camisa y véndale la herida.']},
k2:{ti:'La lámpara',b:(st,fl)=>`Vienen a buscarte a medianoche. La misma bombilla, la misma voz cortés.

Rehn pone un mapa delante de ti.

— Trasladasteis el depósito de munición del batallón. ¿Dónde está el nuevo? Solo una marca. A cambio, esta noche llevo al cabo Selim a un cirujano. ${fl.selimOK?'Su herida está limpia, pero la fiebre sube. Una infección lo mataría en una semana.':'Su herida se ha infectado. Sin cirugía perderá la pierna, quizá la vida.'}

${fl.toldArda?'Luego añade: "Le contó a su amigo que conocía muy bien la ruta del Águila-3. Así que también conoce el depósito."\n\nSe te hiela la sangre. Eso solo se lo contaste a Arda.':'Espera. Deja el bolígrafo sobre el mapa.'}`,
 ch:['Niégate. "Nombre, rango, número de servicio. Nada más."','Marca un lugar falso. Tiene que ser convincente.','Señala el lugar real. La vida de Selim vale más que un depósito.']},
k3:{ti:'El viejo guardia',b:(st,fl)=>`${fl.traitor?'Se llevan a Selim esa noche y lo traen de vuelta por la mañana con la pierna vendada. No tarda en adivinar a cambio de qué vive. Nunca vuelve a mirarte.':fl.fakeIntel?'Dos días después el campo está revuelto. Las tropas de Rehn asaltaron el valle que marcaste y lo encontraron vacío. Esa tarde llaman a Arda a interrogatorio. Vuelve una hora después. Ni un rasguño en la cara.':fl.lieCaught?'Descubrió tu mentira a la primera. Te tuvieron dos días en una celda oscura. Cuando vuelves, Arda te ofrece un trozo de pan y dice: "Ojalá se lo hubieras dicho."':'Por la mañana te devuelven al barracón. Te duelen las costillas. La fiebre de Selim sube y por las noches murmura el nombre de Elif.'}

Esa noche se abre la mirilla de la puerta. El viejo guardia *Tobas* pasa una cantimplora de agua. Tendrá sesenta años; le tiemblan las manos.

— A mi hijo también lo hicieron prisionero, en vuestro lado, hace cuatro años. Cuando volvió me dijo: "Me trataron como a un ser humano."

Apaga la linterna y espera.`,
 ch:['Pídele ayuda a Tobas: "Una noche, una puerta. Del resto nos encargamos."','Pide medicinas para Selim. Primero tiene que vivir.','Dale las gracias pero no pidas nada. No puedes fiarte de nadie.']},
m1:{ti:'El plan de Arda',b:(st,fl)=>`Una semana después, Arda os reúne en un rincón del barracón y baja la voz.

— Bajo la cocina pasa un viejo desagüe pluvial. El jueves por la noche llega el camión de suministros. Mientras repostan el generador, las luces se apagan cuatro minutos. Cuatro minutos, señores. El desagüe sale al arroyo, fuera de la alambrada.

A Mert le brillan los ojos. Selim mira largo rato a Arda y se vuelve hacia ti:

— ¿Cómo aprende un piloto todo esto en tres semanas, sargento?

${fl.fakeIntel?'Recuerdas aquel día: Arda volvió del interrogatorio sin un rasguño.':''}${fl.toldArda?'Recuerdas las palabras de Rehn: la ruta del Águila-3 solo se la contaste a Arda.':''}${fl.clue1?'Uñas limpias. Calcetines nuevos. Pan guardado.':''}`,
 ch:['El plan es bueno. Os escapáis con Arda el jueves por la noche.','Deja a Arda fuera. Solo vosotros tres sabéis el día y la hora.','Pon a prueba a Arda: dile jueves, pero id el martes por la noche.'],
 why:[null,null,'No tienes ninguna pista para sospechar de Arda']},
m2:{ti:'El alambre',b:`En la boca del desagüe hay una reja oxidada, y está cerrada con candado. Para abrirla hace falta un alambre fino y rígido. Un alambre así solo lo hay en el taller, donde os obligan a trabajar dos horas al día.

Mert se ofrece al instante:

— Yo lo consigo, mi sargento. De mí nadie sospecha.

Selim niega con la cabeza:

— No sacrifiques al chaval.`,
 ch:['Deja que lo haga Mert. Es joven y rápido.','Consigue tú el alambre. El riesgo debe ser tuyo.','Pídeselo a Tobas. Nadie registra al viejo guardia.'],
 why:[null,null,'Tobas todavía no confía tanto en ti']},
m3:{ti:'Último interrogatorio',b:(st,fl)=>`${fl.mertBeaten?'Pillaron a Mert en el taller. No encontraron el alambre, pero estuvo dos días sin poder andar. Ahora tendréis que abrir el candado con una cuchara afilada, y tardaréis mucho más.\n\n':fl.wire?'El alambre está bajo la tabla del catre de Selim. Cada vez que alargas la mano, compruebas que sigue ahí.\n\n':'No conseguiste el alambre. Tendréis que abrir el candado con una cuchara afilada.\n\n'}La noche antes de la fuga, Rehn te llama una vez más. Esta vez no hay bombilla ni mapa. Solo una silla y un vaso de té.

— Pronto habrá un intercambio de prisioneros, sargento. La lista la escribo yo. Lea una breve declaración ante la cámara, "Sus comandantes empezaron esta guerra", y mañana estará en casa.

Empuja el vaso hacia ti.

— O… ¿están planeando algo? Dígamelo y nadie será castigado.`,
 ch:['Niégalo sin pestañear.','Acepta leer la declaración. Volver a casa es lo que más importa.','Pregúntale por Arda: "¿Por qué no me dice el nombre del piloto que le lleva información?"'],
 why:[null,null,'No tienes pruebas suficientes sobre Arda']},
e1:{ti:'Cuatro minutos',b:(st,fl)=>`${fl.shook?'Rehn se quedó callado un instante; se quitó las gafas, las limpió y dijo: "¿Qué piloto?" Esa pausa te lo dijo todo.\n\n':''}${fl.test?'Martes por la noche. Arda espera al jueves; probablemente Rehn también.':fl.planArda?'Jueves por la noche. Arda está a tu lado, emocionado. Quizá demasiado.':'Noche. Arda duerme, o finge dormir. Vosotros tres estáis en pie.'}

En el patio el generador tose y se calla. El campo se hunde en la oscuridad total.

${fl.tobas?'La puerta del barracón chasquea. Tobas ha dejado el cerrojo abierto.':fl.wire?'Metes el alambre en el candado. Uno, dos, tres… clic.':'Hurgas el candado con la cuchara. Los segundos se escapan. Un minuto… minuto y medio…'}`,
 ch:['Corred a la cocina. El desagüe empieza ahí.']},
e2:{ti:'El desagüe',b:(st,fl)=>`La reja se abre. Dentro hay agua fría y pestilente hasta la cintura. El techo es tan bajo que la espalda roza la piedra.

${fl.selimSaved||fl.meds?'A Selim le trataron la pierna, pero aún cojea.':fl.selimWorse?'Selim tiene la pierna hinchada y fiebre. Aprieta los dientes a cada paso; solo no puede recorrer cientos de metros.':'La pierna de Selim lo retrasa.'} ${fl.mertHurt||fl.mertBeaten?'Mert también cojea.':''}

El desagüe mide ciento ochenta metros. Las luces volverán en tres minutos.

Selim se detiene y se gira hacia ti:

— Sargento. Dejadme. Salid vosotros y luego traed ayuda.`,
 ch:['"Aquí no se queda nadie." Cárgate a Selim a la espalda.','Llevad a Selim entre Mert y tú.','Acepta la oferta de Selim. Volveréis a por él… quizá.']},
e3:{ti:'La salida',b:(st,fl)=>fl.planArda?`En cuanto asomas la cabeza por el desagüe, dos reflectores se encienden a la vez.

Fuera de la alambrada, justo en la salida, esperan diez soldados. Por el altavoz llega la voz cortés de Rehn:

— Enhorabuena, sargento. Justo a tiempo.

Arda da un paso atrás. Ni siquiera levanta las manos. Uno de los soldados le ofrece un cigarrillo.

— Lo siento, dice Arda. De verdad. Pero quiero volver a casa.

Todo cabe en un solo segundo.`:fl.test?`Salís del desagüe al arroyo. No hay nadie.

A lo lejos, al otro extremo del campo, algo te llama la atención: junto a la puerta norte, donde iba a estar la emboscada del jueves, hay reflectores esperando sobre un camión. La trampa estaba lista. Pero para la noche equivocada.

Arda era de verdad el soplón. Y ahora su mentira os protege.

Por primera vez aparece una sonrisa en la cara de Mert.`:`Salís del desagüe al arroyo. En ese mismo instante empiezan a aullar las sirenas del campo.

Arda debe de haber visto los catres vacíos. O se lo ha dicho a Rehn. Los ladridos se extienden por la noche.

Pero la salida está despejada. Tenéis diez minutos de ventaja.`,
 ch:['Lánzate sobre Arda y tómalo como rehén.','Vuelve a la oscuridad del desagüe y huye por otro ramal.','Corred al bosque. Sin parar.']},
e4:{ti:'El bosque',b:(st,fl)=>`${fl.hostage?'Le rodeas el cuello a Arda con el brazo. Los soldados no pueden disparar; Rehn no quiere perder a su hombre. Usándolo de escudo retrocedéis hasta el bosque. Entre los árboles lo tiras al suelo. Está sollozando.\n\n':''}El bosque está negro como la boca del lobo. ${fl.test?'Detrás no se oye nada; nadie notará vuestra ausencia hasta el amanecer.':'Detrás vienen los perros, cada vez más cerca.'}

${fl.mapKnow?'Recuerdas el viaje en camión: el ruido del puente, luego la recta larga. El río Agua Negra está al sur, a seis kilómetros como mucho.':'No sabes dónde está el río. Solo tienes las estrellas.'}`,
 ch:['Atajad por el viejo camino del pueblo.','Rodead por lo más profundo del bosque. Lento pero seguro.','Meteos en el arroyo y caminad por el agua. Que los perros pierdan el rastro.']},
f1:{ti:'Agua Negra',b:(st,fl)=>`Llegáis al río al amanecer. El Agua Negra baja crecido por el deshielo, rápido y helado. La otra orilla está a cien metros. Esa es vuestra tierra.

Cien metros a la derecha hay un puente. Al principio del puente, una garita y dos soldados.

${fl.patrol?'Detrás, entre los árboles, parpadean las linternas de una patrulla. Os han visto.':'De momento no hay nadie detrás.'} ${fl.leftSelim?'Mert no ha dicho una palabra desde que dejasteis a Selim en el desagüe.':'Selim se apoya en un árbol, con la pierna temblando. No puede nadar con esta corriente.'}

Mert saca algo del bolsillo: una bengala roja que robó en el campo.`,
 ch:['Atad los cinturones y cruzad nadando todos juntos.','Asaltad la garita del puente.','Lanza la bengala hacia la otra orilla. Que los nuestros la vean.']},
f2:{ti:'Los últimos metros',b:(st,fl)=>`${fl.swam?'La corriente os arrastra río abajo. El cinturón de Selim se te escapa de las manos y lo atrapas otra vez. Y por fin tus rodillas tocan el barro.':fl.bridge?'Rápidos y en silencio. Los dos centinelas sueltan las armas. Cruzáis el puente corriendo; vuestras botas resuenan en las tablas.':fl.flare?'La luz roja estalla en el cielo. Un minuto después, una ametralladora en la otra orilla silencia la garita y bajan una lancha al agua.':fl.flareFail?'La bengala cae al agua y se apaga. Los soldados de la garita giran la cabeza. No queda más que correr.':'La corriente es más fuerte de lo que pensabas.'}

${fl.lost?'Algo sale mal. Una mano te agarra el pie y luego lo suelta.':'Alguien grita desde la otra orilla: "¿Quién va?"\n\nIntentas responder pero no te sale la voz. Al final grita Mert:\n\n— ¡Águila-3! ¡Águila-3 ha vuelto a casa!'}`,
 ch:['Continuar']},
end_eve:{b:(st,fl)=>`Los tres estáis vivos.

Una semana después, Selim despierta en el hospital militar tras la operación que le salva la pierna. Elif llega con un ramo de flores silvestres y se sube a la cama de su padre. Selim te mira y solo asiente. Es suficiente.

Mert escribe cada detalle en su informe: la frecuencia, el indicativo, los camiones vacíos. ${fl.photo?'Tus fotos caen en el cuartel general como una bomba.':''} Dos semanas después detienen a un oficial de transmisiones del cuartel general. Fue él quien vendió al Águila-3.

${fl.hostage?'Arda Tekin es devuelto en un intercambio de prisioneros y detenido. En el juicio cuenta que Rehn le prometió "volver a casa".':fl.test?'Eres tú quien escribe en el informe que Arda Tekin era el soplón. Junto a su nombre en la lista del campo se añade una nota.':'Nunca vuelves a saber de Arda Tekin.'}

Mientras te prenden la medalla en la ceremonia, solo piensas en una cosa: el agua helada del Agua Negra y aquella voz desde la otra orilla.

*Nadie se quedó atrás.*`},
end_bedel:{b:(st,fl)=>`Sales a la otra orilla. ${fl.leftSelim?'Pero Selim no está contigo.':'Pero falta alguien.'}

${fl.leftSelim?'Un mes después, el nombre de Selim aparece en una lista de intercambio de prisioneros. Lo atraparon en el desagüe. Perdió la pierna. En el intercambio te mira a los ojos y no dice nada.':'La corriente se llevó a Selim. Encontraron su cuerpo tres días después, en la presa de un molino río abajo. En el bolsillo, empapado y deshecho, llevaba un dibujo de Elif.'}

Mert nunca te dice nada. Pero pide ir a su próxima misión con otro equipo.

Los informes revelan quién vendió al Águila-3. Se hace justicia. Pero cada noche tienes el mismo sueño: una mano perdida, un desagüe, agua oscura.

*Sobreviviste. Pagas el precio cada día.*`},
end_kirli:{b:(st,fl)=>`Vuelves a casa. Pero no te reciben como a un héroe.

Dos días antes de vuestra fuga, la artillería de Vaskar alcanzó el nuevo depósito de munición del batallón. El lugar que le marcaste a Rehn. Murieron cuatro soldados.

Rehn no ocultó de dónde salió la información; en las negociaciones del intercambio puso sobre la mesa tu declaración firmada.

En el consejo de guerra, Selim sube al estrado. Sabe lo que costó la operación que le salvó la pierna. Habla sin mirarte:

— El sargento lo hizo para salvarme la vida. Pero yo nunca lo habría querido.

*Selim vivió. Cuatro familias están de luto. Tú eres la razón de ambas cosas.*`},
end_anlasma:{b:(st,fl)=>`Se enciende la luz roja de la cámara. Lees las frases del papel que tienes delante. Tu voz no tiembla; eso es lo que más te asusta.

A la mañana siguiente hay un intercambio de prisioneros. En la lista solo está tu nombre.

Selim y Mert se quedan en el campo. Tu vídeo se emite en la televisión estatal de Vaskar cada hora durante una semana.

En casa no te espera nadie. Solo un sobre: tu expulsión del ejército.

Seis meses después llega una carta de Mert, que volvió en un intercambio. Una sola frase:

*"Selim murió en el desagüe. Intentó escapar. Me pidió que te dijera: cuida de Elif."*`},
end_karanlik:{b:(st,fl)=>`${st.saglik<=0?'Tu cuerpo no aguanta más. Se te doblan las rodillas y el suelo se acerca a tu cara.':'El ramal oscuro del desagüe termina en un muro. Detrás, las linternas se acercan.'}

Cuando abres los ojos estás otra vez en Karataş. Esta vez no en el barracón, sino en una celda de aislamiento sin ventanas.

Rehn está en la puerta.

— No volverá a intentarlo, sargento. Los dos lo sabemos.

Las semanas se convierten en meses. No vuelves a ver a Selim ni a Mert.

Un día, por la mirilla asoma una cantimplora de agua. Tobas.

— Cuando acabe la guerra, dice. Aguanta. Las guerras acaban algún día.

*Este no es el final de la historia. Pero para ti empieza otra.*`}
}};
})();
