/* KÖSTEBEK · capa en español */
(function(){
TALE_ES.kostebek={
meta:{ti:'El Topo',genre:'Espionaje · Suspense',sub:'Hay un traidor en el cuartel general. Y sabe quién eres.',
 pitch:'Han matado a vuestro agente más valioso; solo cinco personas conocían el lugar de la cita. En cinco días empieza la operación Puerta de Hierro, con doce mil soldados. Un coronel endeudado, una criptógrafa reservada, un ayudante entusiasta y una empleada callada que lleva té a todo el mundo. Encuentra al topo. Pero cuidado: también te vigila a ti.',
 chapters:[{ti:'La filtración',sub:'Grulla ha muerto'},{ti:'Los sospechosos',sub:'Todos tienen un secreto'},{ti:'El cebo',sub:'La trampa del canario'},{ti:'La caza',sub:'El correo del viernes'},{ti:'Puerta de Hierro',sub:'La última noche'}],
 statDefs:[['kanit','Pruebas','var(--acc)'],['gizlilik','Tapadera','var(--blue)'],['guven','Confianza','var(--green)']]},
medal:'Orden del Cazador de Sombras',
end:{kapan:'La trampa',cifte:'Doble juego',yanlis:'La persona equivocada',kacis:'La fuga',yanik:'Quemado'},
scenes:{
k1:{ti:'Grulla',b:`Tu teléfono suena a las 04:10.

— Grulla ha muerto.

*Grulla* era vuestro agente más valioso dentro de Vaskar. Anoche, a las 21:00, hubo una reunión secreta en el Cuartel General del Ejército del Norte y se habló del próximo punto de encuentro de Grulla. A medianoche encontraron a Grulla exactamente allí, con una bala en la cabeza.

Por la mañana, el *general Orhan Bilgin* te llama a su despacho. Cierra la puerta con llave él mismo.

— En esa sala había cuatro personas, capitán. Y el empleado que llevó el acta al archivo. Uno de ellos trabaja para el enemigo. En cinco días empieza *Puerta de Hierro*. Doce mil soldados. Si el plan se filtra…

No termina la frase.

— Tiene cinco días. Nadie sabrá quién es usted. Oficialmente, ha venido a hacer una auditoría.`,
 ch:['Pide las actas de la reunión y los registros del archivo.','Saca en secreto los registros de llamadas y accesos de todos.','"Mi general, que nadie más lo sepa. Ni siquiera su ayudante."']},
k2:{ti:'El auditor',b:(st,fl)=>`${fl.logs?'Los registros son interesantes: el coronel Erim hizo una larga llamada interurbana a medianoche.\n\n':''}${fl.minutes?'Al leer las actas, un detalle te llama la atención: la copia del archivo se recibió solo veinte minutos después de la reunión.\n\n':''}En la reunión de mediodía te presentan como auditor. En la mesa hay cuatro personas:

El *coronel Nevzat Erim*, jefe de operaciones. Habla alto y mira el reloj sin parar.

La *comandante Leyla Sarp*, criptógrafa. Nunca sonríe. Te mira una vez, largo rato, y vuelve a sus notas.

El *teniente Kaan Demir*, ayudante del general. Veintiséis años, entusiasta, sirve café a todos.

Y junto a la puerta, con una bandeja de té, *Sevim Akın*. Empleada del archivo, veintidós años aquí. De esas personas en las que nadie se fija.

¿A quién vigilarás de cerca primero?`,
 ch:['Al coronel Erim. Algo le preocupa.','A la comandante Sarp. Había algo en su forma de mirarte.','Al teniente Demir. Tiene acceso a todo lo del general.']},
k3:{ti:'Primera pista',b:(st,fl)=>`${fl.watch==='nevzat'?'A la hora de comer, el coronel Erim baja al aparcamiento y habla por teléfono dentro de su coche. La ventanilla está entreabierta. "¡Te dije que tendrás tu dinero el viernes! ¡No te acerques a mi familia!", grita.\n\nLe debe dinero a alguien. Mucho.':fl.watch==='leyla'?'A las 20:00 la comandante Sarp sale del cuartel y, en vez de coger el autobús, va andando. En la cafetería frente a la estación se reúne con un hombre. Un sobre cambia de manos sobre la mesa.\n\nNo puedes verle la cara al hombre.':'Cada viernes por la tarde el teniente Demir baja a la ciudad. Pasa por correos y envía las cartas personales del general. Este viernes lleva un sobre de más; la letra no es suya.\n\nEl empleado de correos lo conoce; bromean.'}

Al volver al cuartel te cruzas con Sevim en la puerta de tu despacho. Sonriendo, te ofrece un vaso de té.

— Parece cansado, capitán. Se lo llevo a todos, así que pensé en traerle uno.`,
 ch:['Abre un expediente sobre la persona que has seguido.','Charla un rato con Sevim. Los archiveros lo saben todo.','No dejes ver nada a nadie. Sigue observando.']},
k4:{ti:'Visita nocturna',b:(st,fl)=>`${fl.teaTalk?'Sevim habla de su difunto marido; era piloto y se estrelló en un vuelo de instrucción hace diez años. "Sabían lo de la pieza defectuosa", dice con voz tranquila. "Nunca juzgaron a nadie." Luego cambia de tema.\n\n':''}A medianoche vuelves a tu despacho. Algo va mal.

El orden de las carpetas ha cambiado. Muy poco; tan poco que nadie lo notaría. El dial de tu caja fuerte está dos muescas a la derecha de donde lo dejaste.

Alguien ha registrado esto.

En la esquina de la mesa hay un vaso de té. Todavía tibio.`,
 ch:['Pon en tu despacho una trampa de polvo y una cámara ocultas.','Infórmalo de inmediato al general.','Actúa como si no hubieras notado nada.']},
k5:{ti:'El Jardinero',b:(st,fl)=>`Las 07:00. La comandante Sarp te llama al centro de escucha. Está aún más pálida que de costumbre.

— Anoche desciframos un mensaje de la inteligencia de Vaskar. Quiero que lo lea.

Te tiende el papel:

*"FUENTE JARDINERO INFORMA: CONTRAINTELIGENCIA HA ASIGNADO UN CAPITÁN. DISFRAZADO DE AUDITOR. FUENTE NO EN PELIGRO. DOCUMENTOS PUERTA DE HIERRO EL VIERNES."*

El papel te pesa en la mano.

El topo sabe quién eres. Lo sabía antes de que llegaras.

Leyla baja la voz:

— Este mensaje solo lo hemos visto usted y yo, capitán. Por ahora.`,
 ch:['Continuar']},
m1:{ti:'El coronel',b:(st,fl)=>`La primera entrevista es con el coronel Erim. Con la excusa de la auditoría.

A los cinco minutos estalla:

— ¿Me está interrogando? ¡Llevo treinta años en el ejército!

${fl.watch==='nevzat'||fl.logs?'Tienes su llamada. Deudas. Amenazas. Un motivo perfecto para un topo.':'Oculta algo. Pero ¿qué?'}`,
 ch:['Échale en cara la deuda. Presiónalo.','Revisa en silencio sus cuentas bancarias.','Déjalo. Todo podría ser teatro.']},
m2:{ti:'La criptógrafa',b:(st,fl)=>`${fl.nevzatClear?'El coronel Erim le debe dinero a un usurero. Juego. Vergonzoso, pero no es traición. El usurero no tiene ningún vínculo con el enemigo. Además, la noche de la reunión de Grulla el coronel estaba en el hospital, junto a su hija.\n\n':''}Le toca a la comandante Sarp. Acepta la entrevista, pero tras la primera pregunta levanta un muro.

En su expediente hay una línea: su hermano emigró a Vaskar hace diez años. ${fl.watch==='leyla'?'Y tú la viste recibir un sobre.':''}

— Dónde paso mis tardes no es asunto suyo, capitán.`,
 ch:['Síguela esta noche.','Pregunta al general por ella. Si alguien sabe algo, es él.','Haz que la detengan ya. Su hermano está allí, hay sobres.']},
m3:{ti:'Té y correo',b:(st,fl)=>`${fl.leylaClear?'El general guarda silencio largo rato y luego lo admite: con su conocimiento, Leyla Sarp está captando a un agente de Vaskar para nuestro bando. Nombre en clave: "Cisne". Los sobres son para Cisne. "Si la toca, quema un año de trabajo."\n\n':fl.followLeyla?'Por la noche Leyla se reúne con el mismo hombre en la estación. El sobre vuelve a cambiar de manos. Pero al irse, el hombre le estrecha la mano, empieza a hacer un saludo militar y se contiene en el último momento. Un topo muy raro.\n\n':fl.arrestLeyla?'Leyla es detenida sin decir palabra. El centro de escucha se queda sin jefa.\n\n':''}Tu entrevista con Kaan es breve. Entusiasta, servicial y algo fanfarrón:

— El general me confía todo, capitán. Hasta envío sus cartas personales. A veces Sevim también me da sus cartas, para su tía. Una señora mayor, no entiende de internet.

Al salir, Sevim está en el pasillo. Con una bandeja de té. Le sonríe a Kaan como si fuera su hijo.

Algo empieza a darte vueltas en la cabeza. La hora en que el acta llegó al archivo. El té tibio en tu despacho. Los sobres que lleva Kaan.`,
 ch:['Pide el expediente personal de Sevim Akın.','Vigila de cerca a Kaan. Las cartas pasan por sus manos.','Investiga al hermano de Leyla.'],
 why:[null,null,'Ya sabes por qué Leyla está limpia']},
y1:{ti:'La trampa del canario',b:(st,fl)=>`${fl.arrestLeyla?'Mientras Leyla está detenida, el centro de escucha capta un mensaje nuevo: "JARDINERO: EL AUDITOR HIZO DETENER A SARP. ESTÁ COMETIENDO ERRORES." El topo sigue dentro. Y se burla de ti. Leyla queda libre. La forma en que el general te mira cambia.\n\n':''}${fl.sevimFile?'El expediente de Sevim Akın: su marido, el capitán Cemil Akın, murió hace diez años en un vuelo de instrucción. La investigación se cerró como "error del piloto". Ese año Sevim presentó tres reclamaciones. Ninguna tuvo respuesta.\n\n':''}Decides usar un método clásico: *la trampa del canario.*

Prepararás un documento falso con la fecha de inicio de Puerta de Hierro. Cada sospechoso recibirá una copia con una fecha distinta. La fecha que llegue al enemigo te dirá quién es el topo.

Coronel Erim: 12 de marzo. Comandante Sarp: 14 de marzo. Teniente Demir: 16 de marzo.

Pero todos los documentos pasarán antes por el archivo.`,
 ch:['Pon también una copia aparte en el archivo: 18 de marzo.','Limítalo a los tres oficiales. El archivo solo mueve papeles.','Olvida la trampa. Da la fecha real y mira quién se pone nervioso.'],
 why:['No tienes motivos para sospechar del archivo',null,null]},
y2:{ti:'Cuarenta y ocho horas',b:(st,fl)=>`${fl.trap?'Por la noche tu cámara graba algo: una silueta entrando en tu despacho. No se le ve la cara, pero lleva una bandeja.\n\n':''}Esperas dos días. Sin dormir.

La tercera noche Leyla te llama al centro de escucha. En la mano, un mensaje recién descifrado:

${fl.noTrap?'"JARDINERO: CONFIRMADA FECHA REAL DE PUERTA DE HIERRO."\n\nEl topo envió la fecha real. Y no sabes quién la envió. La operación corre peligro.':fl.archiveCopy?'"JARDINERO: PUERTA DE HIERRO 18 DE MARZO."\n\n*Dieciocho.* La copia del archivo.':'"JARDINERO: PUERTA DE HIERRO 16 DE MARZO."\n\n*Dieciséis.* La copia del teniente Kaan Demir.'}`,
 ch:['Detén a Kaan de inmediato.','No toques a nadie. Síguelo hasta la fuente.','Ve al general y pídele que cambie la fecha de la operación.','Registra el archivo en secreto por la noche.']},
y3:{ti:'La verdad',b:(st,fl)=>`${fl.arrestKaan?'Kaan llora en la sala de interrogatorios. "¡Yo no he hecho nada! ¡Solo llevaba cartas!" Jura que no le dio el documento a nadie. La copia que tenía en su mesa, dice, la devuelve al archivo cada tarde.\n\nCada tarde. Al archivo.':fl.microfilm?'En el cajón inferior del archivo, dentro de la caja de una máquina de escribir, encuentras una pequeña cámara y tres rollos de microfilm. Uno contiene el acta de la reunión de Grulla.':fl.alerted?'En el archivo chirría la puerta de un armario. Al fondo del pasillo se enciende una luz y se apaga. Alguien te ha visto.':fl.dateChanged?'El general aplaza la operación una semana. Los planes de doce mil soldados van a la papelera. Pero el topo sigue dentro.':'Algo encaja: Kaan devuelve sus documentos al archivo cada tarde. Al archivo. A Sevim.'}

${fl.alerted?'':'Las piezas se unen en tu cabeza. El acta llegó al archivo veinte minutos después de la reunión. Alguien dejó un té tibio en tu despacho. Kaan lleva cartas "para la tía de Sevim".'}

Mañana es viernes. Kaan llevará las cartas a correos.`,
 ch:['Continuar']},
v1:{ti:'Viernes',b:(st,fl)=>`${fl.arrestKaan?'Liberas a Kaan y le pides una cosa: que actúe como si todo fuera normal. Acepta; le tiemblan las manos.\n\n':''}Viernes, 14:20. Kaan sale del cuartel. En la mano, las cartas del general y un sobre más. Azul, escrito a mano: *"Sra. Saniye, barrio de Yalı, n.º 14."*

Empieza a llover. Kaan entra en correos. Tú estás en la acera de enfrente.

${fl.alerted?'Pero Sevim no ha venido a trabajar esta mañana. Ha dicho que estaba enferma.':''}`,
 ch:['Pacta con el jefe de correos y requisa el sobre antes de que salga.','No toques el sobre. Pon vigilancia en la dirección de la Sra. Saniye.','Para a Kaan allí mismo y quítale el sobre.']},
v2:{ti:'La señora Saniye',b:(st,fl)=>`${fl.letter?'Dentro del sobre hay una tarjeta de felicitación. Una flor dibujada por un nieto. Y pegado dentro del cartón grueso, un microfilm del tamaño de una uña.':fl.watchAddr?'El n.º 14 del barrio de Yalı es una casa vacía. Pero cada viernes por la tarde, a la misma hora, un hombre vacía su buzón. Con un coche matriculado a nombre del agregado comercial de Vaskar.':'El sobre se envió. Lo perdiste.'}

${fl.loud?'En correos, Kaan grita: "¿Qué hace, capitán?". Todos lo oyen. La noticia llegará al cuartel en una hora.':''}

Al volver a tu despacho por la tarde, hay otro té en tu mesa. Esta vez frío. Debajo, una nota doblada:

*"Los que mataron a Cemil siguen ascendiendo. ¿A quién protege usted, capitán?"*

Sevim Akın ya no se esconde.`,
 ch:['Lleva todas las pruebas al general.','Guárdate las pruebas. Enfréntate antes a Sevim.']},
z1:{ti:'La última noche',b:(st,fl)=>fl.alerted||fl.loud?`Sevim Akın no está en casa. Ni en el archivo. Tiene el teléfono apagado.

El equipo de Leyla detecta algo: un billete para el tren fronterizo de las 23:40, con nombre falso.

Lluvia en la estación. El tren sale en diez minutos. En el andén, con una mochila, una anciana con el pelo teñido. Sevim.

Te ve. No huye. Solo espera.`:`Las 22:00. En el archivo hay una sola lámpara encendida.

Sevim Akın está sentada a su mesa. Delante tiene dos vasos de té. Como si te esperara.

— Siéntese, capitán. Parece cansado.

Tienes ${st.kanit>=60?'pruebas suficientes: el microfilm, las cartas, los mensajes cifrados.':'algunas pruebas, pero quizá no basten ante un tribunal.'}

— Sabían lo de la pieza defectuosa del avión de Cemil. Yo archivé el informe, capitán. Con mis propias manos. Luego el general que lo firmó fue ascendido. Vaskar solo me ofreció una cosa: que algún día todo el mundo oyera el nombre de ese general.

Puerta de Hierro empieza mañana a las 05:00.`,
 ch:['Arréstala.','Ofrécele un trato: enviará a Vaskar un último informe falso.','Arresta a Kaan. Todas las cartas pasaron por sus manos.','Arresta a Leyla Sarp. Su hermano, los sobres…'],
 why:[null,'No tienes bazas suficientes para eso','Ya sabes que Kaan es inocente','Ya sabes que Leyla es inocente']},
end_kapan:{b:(st,fl)=>`${fl.alerted||fl.loud?'Dos minutos antes de que salga el tren, las esposas se cierran en las muñecas de Sevim. No se resiste. "Llega tarde", dice, "pero no mucho."':'Sevim Akın se levanta y tiende las muñecas. No ha tocado su té.'}

A las 05:00 empieza Puerta de Hierro. Las divisiones de Vaskar se han preparado para la fecha equivocada; su línea defensiva está medio vacía. Doce mil soldados alcanzan sus objetivos sin bajas.

En una semana cae la red del Jardinero: el buzón del barrio de Yalı, el agregado comercial, dos enlaces.

En el juicio de Sevim sale a la luz algo más: el expediente del accidente de instrucción de hace diez años. La pieza defectuosa. La firma. El fiscal militar reabre el caso.

Mientras el general Bilgin te prende la condecoración, se inclina a tu oído:

— Ha atrapado al topo, capitán. Pero no olvidemos a quienes la convirtieron en lo que es.

*Grulla ha sido vengado. Y la verdad ha salido del archivo por primera vez.*`},
end_cifte:{b:`Sevim mira su té largo rato. Luego coge papel y bolígrafo.

A las 23:10 sale hacia la inteligencia de Vaskar un último informe del Jardinero: *"PUERTA DE HIERRO CANCELADA. FUERZAS DESPLAZÁNDOSE AL SUR."*

A las 05:00 el ataque desde el norte pilla a Vaskar totalmente desprevenido. Tres divisiones desplazadas al sur quedan fuera de combate los dos primeros días sin disparar un tiro.

Según lo pactado, Sevim pasa años enviando a Vaskar los informes que tú redactas. A cambio se reabre el expediente de su marido. El general retirado que lo firmó es citado a declarar.

Un día pasas por el archivo. Sevim te pone delante un vaso de té.

— Esta vez es solo té, capitán, dice. No sonríe. Pero sus ojos, por primera vez, no parecen cansados.

*Atrapar a un topo es una victoria. Darle la vuelta es ganar una guerra.*`},
end_yanlis:{b:`Mientras firmas la orden de detención, una voz interior te dice que te detengas. No le haces caso.

A las 05:00 empieza Puerta de Hierro. Las divisiones de Vaskar esperan exactamente en el lugar y a la hora correctos. La primera oleada sufre grandes pérdidas. La operación se detiene al tercer día.

Una semana después, el centro de escucha capta un mensaje nuevo:

*"JARDINERO: EL AUDITOR DETUVO A LA PERSONA EQUIVOCADA. LA ACTIVIDAD CONTINÚA."*

Una persona inocente perdió su carrera, quizá su vida. A ti te apartan del servicio.

Al salir del cuartel pasas por delante del archivo. Sevim está en la puerta. Con una bandeja.

— Buen viaje, capitán. ¿Se va sin tomarse un té?`},
end_kacis:{b:(st,fl)=>`${fl.alerted||fl.loud?'En el andén abarrotado la pierdes de vista un instante. El tren arranca. Una cara en la ventanilla del último vagón.':'Tus pruebas no bastan. Por la mañana el abogado de Sevim consigue su libertad. Por la tarde, la puerta de su casa está abierta y la casa vacía.'}

Tres días después, la televisión estatal de Vaskar emite una entrevista. Sevim Akın muestra a la cámara el expediente de la muerte de su marido y habla. Lo cuenta todo.

Puerta de Hierro se aplaza un mes por el riesgo de filtración. La oportunidad se esfuma.

Pero algo ha cambiado: el expediente del accidente de instrucción de hace diez años está ahora en manos de todos. El parlamento crea una comisión de investigación.

*El topo escapó. Pero la pregunta que dejó sigue aquí: ¿a quién estábamos protegiendo?*`},
end_yanik:{b:(st,fl)=>`${st.guven<=0?'El general te llama a su despacho. En su mesa hay un expediente: sobre ti. Una denuncia anónima, registros bancarios falsos, correspondencia con Vaskar. Todo inventado, todo impecable.':'Una mañana tu acreditación no funciona en la entrada. Seguridad te acompaña fuera, con educación pero con firmeza.'}

El topo te encontró antes que tú a él. Y te disparó con tu propia arma: la sospecha.

Te apartan de la investigación. El oficial que te sustituye empieza con las notas que dejaste. Las notas pasan por el archivo.

Una semana después llega un sobre a tu casa. Dentro, una bolsita de té y una sola línea:

*"Suerte, capitán. — J."*`}
}};
})();
