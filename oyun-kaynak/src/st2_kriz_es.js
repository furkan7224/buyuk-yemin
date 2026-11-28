/* KRİZ MASASI · capa en español */
(function(){
TALE_ES.kriz={
meta:{ti:'Gabinete de Crisis',genre:'Política · Suspense',sub:'Nueve civiles muertos. Todos quieren venganza. ¿Y si es el enemigo equivocado?',
 pitch:'A medianoche atacaron un pueblo fronterizo. El dron es de fabricación vaskariana, el vídeo está en internet, la gente en la calle y el ejército espera tu orden. Pero los restos cuentan otra historia, y el presidente de Vaskar te envía un mensaje secreto: "Yo no lo envié." Setenta y dos horas. O empiezas una guerra o la evitas.',
 chapters:[{ti:'03:12',sub:'Atacan Valleverde'},{ti:'Pruebas',sub:'Huellas en los restos'},{ti:'El trato',sub:'La oferta de Kessel'},{ti:'El golpe',sub:'La capital arde'},{ti:'La mañana',sub:'La decisión en el atril'}],
 statDefs:[['halk','Pueblo','var(--acc)'],['diplomasi','Diplomacia','var(--blue)'],['hazirlik','Preparación','var(--green)']]},
medal:'Orden de Estado a la Gestión de Crisis',
end:{baris:'Arquitecto de la paz',soguk:'Paz fría',savas:'Guerra',zafer:'Victoria sangrienta',dusus:'La caída'},
scenes:{
r1:{ti:'03:12',b:`El teléfono te despierta. Son las 03:12.

— Señor presidente, han atacado Valleverde.

Veinte minutos después estás en el Gabinete de Crisis. En las pantallas, un mercado en llamas. Un dron ha lanzado un misil sobre el pueblo fronterizo de Valleverde. Nueve civiles muertos. Tres de ellos, niños.

Cuatro personas alrededor de la mesa:

El *general Tuna Kara*, jefe del Estado Mayor, con el puño sobre la mesa:

— El dron es vaskariano. Sabemos de qué base despegó. En dos horas puedo borrarla del mapa.

*Aylin Er*, ministra de Exteriores:

— Si atacamos sin pruebas, los que empezamos la guerra somos nosotros.

*Kerem Aksoy*, jefe de inteligencia, mira sus notas en silencio. *Deniz Yalın*, jefa de comunicación, muestra su teléfono: el ataque lleva horas siendo el tema número uno en las redes.

Todos te miran.`,
 ch:['Autoriza a Tuna: que ataque la base de drones.','Pon al ejército en alerta, pero sin abrir fuego.','Llama por la línea de emergencia al presidente de Vaskar, Kessel.']},
r2:{ti:'El vídeo',b:(st,fl)=>`${fl.strike1?'A las 05:40 nuestros misiles alcanzan la base de drones. La televisión estatal de Vaskar muestra los hangares en llamas y grita "ataque cobarde".\n\n':fl.called?'Kessel contesta al primer tono. Su voz suena cansada. "No lo enviamos nosotros", dice. "Lo juro." Luego se corta la línea.\n\n':''}Las 07:00. Deniz pone un vídeo. Soldados con uniforme vaskariano miran arder Valleverde, ríen y alzan sus copas. Ya tiene cuarenta millones de visualizaciones.

— La gente está en la calle, señor. Se concentran frente al parlamento. Quieren venganza.

Deniz baja la voz:

— Pero hay algo. Nuestro equipo técnico cree que el vídeo podría ser falso. Las sombras no cuadran. Aún no están seguros.

En una hora hablarás a la nación.`,
 ch:['Habla con dureza: "Pagarán por esto."','Habla con calma: "La investigación sigue, nadie va a precipitarse."','Anuncia que el vídeo podría ser falso.']},
r3:{ti:'Los restos',b:(st,fl)=>`${fl.fakeFail?'Tu declaración sale mal. La oposición dice: "El presidente defiende al enemigo." Caes diez puntos en las encuestas.\n\n':fl.fakeOk?'El equipo técnico encuentra y publica la prueba ese mismo día: los uniformes del vídeo se cambiaron hace tres años. La opinión pública se divide, pero la ira se enfría un grado.\n\n':''}Por la tarde Kerem pone sobre la mesa las primeras fotos de los restos del dron.

— Kestrel-7. Sí, lo usa el ejército de Vaskar. Pero mire: han limado los números de serie. En una operación oficial nadie se molesta en eso. Y este modelo solo lo tiene una unidad: *el 3.er Ejército del general Morav.*

— ¿Quién es Morav? pregunta Aylin.

— El mayor rival de Kessel. Hace un año que hay rumores de golpe. Y es el único general vaskariano que quiere la guerra.`,
 ch:['Kerem, manda los restos al laboratorio. Quiero cada tornillo.','Tráeme todo lo que tengas sobre Morav.','Comparte la información con nuestros aliados ya.']},
r4:{ti:'La frontera',b:(st,fl)=>`La segunda noche. La voz de Tuna nunca había sonado tan tensa:

— Los tanques de Vaskar avanzan hacia la frontera. Sesenta tanques, dos brigadas mecanizadas. ${fl.strike1?'Usan nuestro ataque a la base como pretexto; dicen que "atacamos primero".':'Afirman que preparábamos un ataque.'}

Kerem interviene:

— Adivine qué unidades. *El 3.er Ejército.* Las tropas de Morav. Puede que se muevan sin órdenes de Kessel.

Tuna golpea la mesa:

— ¡Sean órdenes de quien sean, esos tanques están en nuestra frontera!`,
 ch:['Envía dos divisiones a la frontera. Muestra fuerza.','Retira tus tropas diez kilómetros de la frontera. Zona de amortiguación.','Convoca una reunión urgente del Consejo de Seguridad de la ONU.']},
r5:{ti:'Línea privada',b:(st,fl)=>`Las 04:50. No has dormido. Estás solo en el Gabinete de Crisis; en las pantallas, imágenes térmicas de los tanques en la frontera.

Se abre la puerta. Kerem, con un papel en la mano, sin aliento:

— Señor. Un mensaje del presidente de Vaskar, Kessel, por su canal privado. Solo para usted.

Coges el papel:

*"Yo no envié ese dron. Los tanques de la frontera no fueron por orden mía. No puedo controlar a mi propio ejército. Morav quiere una guerra, porque una guerra lo llevará al poder. En cuarenta y ocho horas habrá un golpe o una guerra. Quizá ambas cosas. Ayúdeme. — I.K."*

Kerem susurra:

— También podría ser una trampa, señor.`,
 ch:['Continuar']},
s1:{ti:'Confianza',b:`Por la mañana lees el mensaje de Kessel en el Gabinete de Crisis. La sala se queda en silencio.

Tuna habla primero:

— Es una táctica dilatoria. Quieren tenernos esperando mientras preparan el ataque.

Aylin niega con la cabeza:

— O de verdad pide ayuda. Conozco a Kessel. No quiere la guerra.

Deniz mira su teléfono:

— Si filtramos el mensaje, la gente verá que Vaskar está dividido. Pero quemaríamos a Kessel.`,
 ch:['Que Aylin se reúna en secreto con el enviado de Kessel en un país neutral.','No creeré a nadie sin ver pruebas.','Filtra el mensaje a la prensa.']},
s2:{ti:'El laboratorio',b:(st,fl)=>`${fl.secretTalk?'Aylin vuelve por la tarde: "Kessel va en serio. Quiere la ubicación del centro de mando de Morav. A cambio dice que lo detendrá."\n\n':fl.leaked?'El mensaje abre todos los informativos del mundo. En Vaskar, declaran a Kessel "traidor que colabora con el enemigo". Has reforzado la posición de Morav.\n\n':''}El equipo de Kerem trabajó toda la noche.

${fl.debris?'— Los restos de combustible del dron coinciden exactamente con el depósito de la base de Morav en Llanura Negra. Nuestro equipo encontró una ruta en el ordenador de vuelo: despegue en Llanura Negra, línea recta hasta Valleverde. Esto es obra de Morav.':fl.morav?'— El mes pasado Morav recibió un gran pago de una empresa de armas extranjera. Y la mitad de las cuentas que difundieron el vídeo primero están vinculadas a su unidad de propaganda. Se crearon dos días antes del ataque a Valleverde.':'— No tenemos nada concluyente, señor. Solo una fuerte sospecha.'}

Tuna escucha en silencio. Luego:

— Si es Morav, nadie se opondrá a que ataquemos a Morav.`,
 ch:['Revela las pruebas al mundo.','Entrega las pruebas en secreto a Kessel.','Ordena preparar una operación quirúrgica contra el centro de mando de Morav.']},
s3:{ti:'El parlamento',b:(st,fl)=>`Tercer día. Cien mil personas frente al parlamento. En las pancartas, fotos de los niños muertos en Valleverde.

Deniz lee la última encuesta: ${st.halk>=55?'tu apoyo es alto, pero frágil.':st.halk>=35?'treinta y ocho por ciento. La gente está indecisa.':'veintinueve por ciento. La gente no confía en ti.'}

En televisión, el líder de la oposición dice "El presidente tiene miedo" y anuncia que preparan una moción de censura. La votación será en cuatro días.

Llega una carta de Valleverde. La escribe la madre de uno de los niños muertos. Una sola línea:

*"No quiero venganza por mi hijo. Quiero que ninguna otra madre pase por esto."*`,
 ch:['Muestra las pruebas al parlamento en sesión cerrada.','Ve a Valleverde. Reúnete con las familias una por una.','Declara el estado de excepción y prohíbe las protestas.']},
t1:{ti:'Kessel',b:(st,fl)=>`${fl.visited?'En Valleverde un anciano te coge la mano y dice: "No vayan a la guerra, no perdamos también a nuestros hijos." Las cámaras lo graban todo.\n\n':fl.emergency?'Cordones policiales en las calles. Las protestas se disuelven. La prensa extranjera habla de "giro autoritario".\n\n':''}Medianoche, una videollamada cifrada. En la pantalla, Ivar Kessel. Aparenta sesenta años, pero sus ojos parecen tan cansados como los de un hombre de ochenta.

— Le diré la verdad. Las unidades de Morav se preparan para rodear la capital. Me quedan dos divisiones leales. Si conozco la ubicación exacta del centro de mando de Morav, puedo hacer que lo detengan esta noche.

Hace una pausa.

— Pero quiero una cosa más. Morav hará otra provocación en la frontera. Por favor… no respondan. Si disparan una sola bala, mi pueblo se unirá tras él.`,
 ch:['Dale la ubicación del centro de mando de Morav.','Primero quiero una disculpa. Por Valleverde, en público.','No prometas nada. Corta la llamada.'],
 why:['No sabes dónde está Morav; todavía no le has pedido nada a Kerem',null,null]},
t2:{ti:'Provocación',b:(st,fl)=>`${fl.apology?'A la mañana siguiente Kessel sale en televisión y pide perdón por Valleverde. "Esto no lo hizo el pueblo de Vaskar", dice. Los canales de Morav lo declaran traidor.\n\n':''}Al día siguiente, a las 14:20. El puesto fronterizo de Aldea Colina está bajo fuego de artillería. Tres de nuestros soldados mueren.

Kerem lo confirma al instante: el fuego vino de las baterías de Morav. Tal como dijo Kessel.

Tuna se levanta. Tiene los ojos rojos:

— Señor presidente, han muerto tres de nuestros soldados. Si este ejército no responde al fuego, nadie volverá a tomarnos en serio. Deme permiso.`,
 ch:['Respuesta limitada: silencia solo la batería que disparó.','No respondas. Mantén tu palabra a Kessel.','Lanza una campaña aérea a gran escala. Destruye el ejército de Morav.']},
u1:{ti:'La capital arde',b:(st,fl)=>`${fl.fullWar?'Nuestros aviones bombardean las posiciones de Morav hasta el amanecer. Morav sale en televisión gritando: "¡Pueblo de Vaskar! ¡El enemigo nos ataca!" El pueblo se une tras él. Hasta las divisiones leales a Kessel se le suman.\n\n':''}Las 02:00. Imágenes en directo de la capital de Vaskar: tanques en las calles, combates alrededor del palacio presidencial.

Morav ha dado el golpe.

${fl.gaveLoc?'Pero algo le sale mal: su centro de mando está rodeado por las unidades leales a Kessel. Morav está en el terreno, pero sin cerebro.':'Kessel está atrapado en el palacio. Sus unidades leales están dispersas.'}

La línea privada de Kessel parpadea. Su voz llega a duras penas, con disparos de fondo:

— La aviación de Morav se prepara para bombardear la capital. Si cierran su espacio aéreo a sus aviones, no podrán rodear por la frontera. Esta noche gano. Le quedaré en deuda.`,
 ch:['Cierra nuestro espacio aéreo a los aviones de Morav. Intercéptalos si hace falta.','Espera. Hablarás con quien gane.','Es la ocasión: ataca los tanques de Morav en la frontera.']},
u2:{ti:'Antes del alba',b:(st,fl)=>`${fl.helpKessel?'Las 03:30. Seis cazas de Morav se acercan a nuestra frontera. Delante, nuestros aviones. Un solo aviso por radio. Los pilotos de Morav dan media vuelta.':fl.wait?'Hasta las 05:00 no está claro quién ganará. En la capital se combate hasta el amanecer.':'Los combates en la frontera se extienden. Los dos ejércitos de Vaskar, el de Kessel y el de Morav, se unen contra el mismo enemigo: tú.'}

${fl.fullWar?'Tuna muestra un mapa en la pantalla. "En tres días podemos avanzar hasta Llanura Negra", dice. Aylin hunde la cara entre las manos.':fl.helpKessel&&fl.gaveLoc?'Las 06:10. La voz de Kessel en la línea, tranquila esta vez: "Morav ha sido detenido. Se acabó."':fl.helpKessel?'Kessel mantiene el palacio. Pero Morav sigue libre; sus unidades se retiran al norte.':'Por la mañana Vaskar está partido en dos. Kessel controla el sur; Morav, el norte.'}

A las 09:00 harás una declaración al mundo. Todas las cámaras estarán sobre ti.`,
 ch:['Continuar']},
v1:{ti:'El atril',b:(st,fl)=>`Las 09:00. La sala de prensa está llena. Corresponsales de cuarenta países. Detrás, la bandera.

${fl.fullWar?'En una esquina de la pantalla, imágenes en directo: aldeas ardiendo en la frontera. A ambos lados.':'En una esquina de la pantalla, el mercado de Valleverde. Limpio, pero aún ennegrecido.'}

Tienes en la mano el discurso que preparó Deniz. Pero tiene tres finales distintos; tú decidirás cuál leer.

${st.halk<35?'La moción de censura se vota en dos días. Tu mayoría en el parlamento se derrite.':''}`,
 ch:['Muestra todas las pruebas: Morav atacó Valleverde, el vídeo era falso. Ofrece la paz.','Proclama la victoria: "Nuestro enemigo ha pagado el precio."','"Rompemos todas las relaciones con Vaskar." Cierra la frontera.','Amplía la guerra: "Llegaremos hasta Llanura Negra."'],
 why:['Una oferta de paz en plena guerra no convence a nadie',null,null,null]},
end_baris:{b:(st,fl)=>`En las pantallas aparecen la ruta de vuelo del dron, el análisis del combustible, el origen del vídeo falso. Un murmullo recorre la sala.

${fl.gaveLoc?'A esa misma hora empieza en Vaskar el juicio contra Morav.':'Una semana después, en el norte, sus propios oficiales entregan a Morav.'}

Un mes más tarde te reúnes con Kessel en Valleverde. Se levanta un monumento en el mercado. Kessel lee uno a uno los nombres de los nueve muertos y estrecha la mano de cada familia.

${fl.restraint?'Visitas en persona a las familias de los tres soldados caídos en Aldea Colina. Un padre te dice: "La muerte de mi hijo no se convirtió en una guerra. Con eso basta."':''}

La moción de censura se retira. Por primera vez superas el sesenta por ciento en las encuestas.

La madre de Valleverde escribe otra carta. Esta vez, dos líneas:

*"Ninguna otra madre pasó por esto. Gracias."*`},
end_soguk:{b:(st,fl)=>`La guerra no estalla. Pero la paz tampoco llega.

${fl.wait?'Vaskar está partido en dos; Morav en el norte, Kessel en el sur. Ambos te culpan.':'La frontera se cierra. Se llama a consultas a los embajadores.'} A ambos lados de la frontera, los soldados se mirarán durante años.

El mercado de Valleverde reabre, pero ya nunca está tan concurrido. Los jóvenes del pueblo se mudan a las grandes ciudades.

Sobrevives a la moción de censura por los pelos. La oposición habla cada día de "justicia a medias".

Una noche te sientas en el Gabinete de Crisis vacío. Las pantallas apagadas. La línea privada de Kessel nunca suena.

*Evitaste una guerra. Pero no supiste construir el puente que evitaría la siguiente.*`},
end_savas:{b:`Antes de que termines de hablar, estallan combates en tres puntos de la frontera.

Los dos ejércitos de Vaskar están ahora bajo una sola bandera: la de Morav. Una semana después, Kessel es declarado "desaparecido".

La guerra dura nueve meses. Llegáis a Llanura Negra, pero no podéis sostenerla. Al final la frontera se vuelve a trazar donde estaba antes de la guerra.

En Valleverde murieron nueve personas. En esta guerra, once mil.

Años después, un libro de historia escribe que el ataque a Valleverde fue un montaje de un general golpista. Que hiciste exactamente lo que Morav quería. La última frase del libro:

*"Las pruebas estaban ahí. Pero nadie quiso esperar."*`},
end_zafer:{b:`En tres semanas el ejército de Morav se desmorona. Atrapan a Morav en una casa de pueblo. Kessel vuelve al poder en una capital devastada, pero ahora es un hombre débil.

En el país se respira victoria. Tus encuestas se disparan. Banderas en las plazas.

Pero las cifras son frías: cuatro mil trescientos soldados, de ambos bandos. Miles de civiles en las aldeas fronterizas. Diez veces Valleverde.

Un día llega a tu mesa la segunda carta de la madre de Valleverde:

*"Vengó a mi hijo. Y ahora, ¿cuántas madres hay como yo?"*

Guardas la carta en el cajón. Cada mañana la sacas y la lees.

*Ganaste. Pero ya no sabes qué significa ganar.*`},
end_dusus:{b:`Mientras el parlamento vota la moción de censura, apagas la televisión. Ya sabes el resultado.

La gente dejó de confiar en ti. Las calles estallaron, el gabinete se deshizo, tus colaboradores dimitieron uno tras otro.

La primera decisión del gobierno provisional que te sustituye es marchar hacia la frontera. El plan de Tuna Kara. Justo lo que Morav esperaba.

Al salir del palacio, Aylin te acompaña hasta la puerta.

— Intentó hacer lo correcto, dice. Pero no supo explicárselo a la gente.

*En una crisis, tener razón no basta. La gente tiene que escucharte.*`}
}};
})();
