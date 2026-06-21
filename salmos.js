const emociones = {
    ansiedad: {
        v: '"Pongan todas sus preocupaciones en las manos de Dios, porque él cuida de ustedes." (1 Pedro 5, 7)',
        r: 'El feed de las redes sociales te vende vidas perfectas, cuerpos perfectos y lujos falsos, haciéndote creer que tu realidad no vale nada. Dios no ve tus seguidores ni tus likes; Él ve tu corazón y te diseñó con un valor infinito que ninguna app te puede dar.',
        c: '🛡️ RETO ESPIRITUAL: Apaga las pantallas por los próximos 15 minutos. Siéntate en silencio, respira hondo y repite en tu mente: "Señor, mi paz viene de Ti, no del mundo".'
    },
    soledad: {
        v: '"El Señor mismo marchará al frente de ti y estará contigo; nunca te dejará ni te abandonará." (Deuteronomio 31, 8)',
        r: 'A veces el chat de WhatsApp está vacío, nadie responde tus historias y sientes que eres invisible para los demás. El mundo digital te condiciona a depender de la validación de otros. Pero el Creador del universo está en tu corazón esperando en silencio que le hables.',
        c: '🙏 RETO ESPIRITUAL: Abre la app de notas o una libreta y escribe una oración de un párrafo hablándole a Jesús como a tu mejor amigo. Cuéntale lo que te duele.'
    },
    hueva: {
        v: '"Manténganse despiertos y oren, para que no caigan en tentación. El espíritu está dispuesto, pero el cuerpo es débil." (Mateo 26, 41)',
        r: 'El scroll infinito está diseñado para adormecerte. Te mantiene despierto hasta la madrugada viendo videos sin sentido, pero te da una hueva inmensa rezar aunque sea un minuto antes de dormir. El demonio usa la distracción para alejarte de la fuente de tu fuerza.',
        c: '⚡ RETO ESPIRITUAL: Configura una alarma diaria hoy en tu cel llamada "Cita con el Rey". Cuando suene, deja el teléfono a un lado y reza un Padre Nuestro con los ojos cerrados.'
    },
    tentacion: {
        v: '"Huyan de la impureza. ¿No saben que su cuerpo es templo del Espíritu Santo?" (1 Corintios 6, 18-19)',
        r: 'El algoritmo te avienta constantemente imágenes o videos provocativos que ensucian tu mente y tu alma, buscando que caigas en la pornografía o la lujuria. No dejes que las redes traten tu cuerpo y tu mente como un basurero. Fuiste hecho para cosas grandes.',
        c: '⚔️ RETO ESPIRITUAL: Si te topas con contenido malo, dale inmediatamente a "No me interesa", bloquea la pantalla y reza un Ave María ofreciéndole tu pureza a la Virgen.'
    },
    enojo: {
        v: '"El amor es paciente, es servicial; el amor no tiene envidia, no presume, no se engríe." (1 Corintios 13, 4)',
        r: 'Es fácil sentir resentimiento o envidia en redes cuando ves que a otros les va mejor, o cuando te tiran un mal comentario en internet. El odio digital es contagioso, pero Jesús nos llama a romper la cadena del mal respondiendo con madurez y altura.',
        c: '🤍 RETO ESPIRITUAL: Elige mentalmente a una persona que te caiga mal o que te haya hecho daño en redes, y reza un Gloria al Padre pidiendo sinceramente por su felicidad.'
    },
    vacio: {
        v: '"Porque yo sé muy bien los planes que tengo para ustedes —afirma el Señor—, planes de bienestar y no de calamidad, a fin de darles un futuro y una esperanza." (Jeremías 29, 11)',
        r: 'Puedes pasar 4 horas al día en TikTok y, al apagar el cel, sentir un vacío horrible en el pecho. Es porque las redes entretienen los ojos pero no llenan el alma. Tu propósito en esta vida no lo define una tendencia de internet; lo define Dios.',
        c: '🎯 RETO ESPIRITUAL: Busca hoy a alguien de tu familia o un amigo cercano, míralo a los ojos y hazle un favor o una buena acción sin esperar nada a cambio.'
    }
};

const salmos = [
    {
        v: 'SALMO 1\n"Dichoso el hombre que no sigue el consejo de los impíos, ni se detiene en la senda de los pecadores, ni se sienta en la reunión de los cínicos, sino que su gozo es la ley del Señor, y medita su ley día y noche..."',
        r: 'Reflexión: Las redes sociales nos incitan constantemente a seguir modas vacías. Este salmo te invita a elegir con cuidado tus entornos para que tu alma dé buenos frutos.',
        c: '⚡ RETO: Deja de seguir a 3 cuentas en redes que te inciten a criticar, juzgar o alejarte de tus valores.'
    },
    {
        v: 'SALMO 3\n"¡Señor, cuántos son mis adversarios! Cuántos dicen de mí: «Ya no tiene salvación en Dios». Mas tú, Señor, eres mi escudo, mi gloria, el que levanta mi cabeza..."',
        r: 'Reflexión: Cuando defiendes tus principios, la masa digital se te puede echar encima. Tu seguridad y valor real están en el cuidado fiel del Señor.',
        c: '⚡ RETO: Si alguien se burla de tus creencias, no pelees. Dedícale un Padre Nuestro en silencio.'
    },
    {
        v: 'SALMO 4\n"Escúchame cuando clamo, oh Dios de mi justicia... ¿Hasta cuándo amaréis la vanidad y buscaréis la mentira? Sabed que el Señor aparta al piadoso para sí... En paz me acostaré y asimismo dormiré; porque solo tú, Señor, me haces vivir confiado."',
        r: 'Reflexión: El mundo virtual te empuja a la apariencia. La verdadera paz del alma no nace de las interacciones vacías, sino de la tranquilidad que Dios te otorga al descansar.',
        c: '⚡ RETO: Apaga tu teléfono 30 minutos antes de dormir y haz un examen de conciencia sobre tu día.'
    },
    {
        v: 'SALMO 8\n"¡Oh Señor, Señor nuestro, cuán glorioso es tu nombre en toda la tierra!... Cuando veo tus cielos, obra de tus dedos, la luna y las estrellas que tú formaste, digo: ¿Qué es el hombre para que de él te acuerdes?..."',
        r: 'Reflexión: Mientras el algoritmo te reduce a un simple número de consumidor, Dios te contempla como la obra cumbre de su creación, dotado de un alma inmortal.',
        c: '⚡ RETO: Observa la naturaleza o el cielo un momento y repite: "Señor, gracias por amarme tanto".'
    },
    {
        v: 'SALMO 13\n"¿Hasta cuándo, Señor? ¿Me olvidarás para siempre? ¿Hasta cuándo tendré conflictos en mi alma, con tristeza en mi corazón todo el día?... Mas yo en tu misericordia he confiado; mi corazón se alegrará en tu salvación."',
        r: 'Reflexión: Hay días grises donde las redes te hacen creer que la vida de todos es perfecta menos la tuya. La tristeza digital se vence confiando en la fidelidad real de Dios.',
        c: '⚡ RETO: De rodillas ante un crucifijo o imagen, repite tres veces: "Sagrado Corazón de Jesús, en Vos confío".'
    },
    {
        v: 'SALMO 15\n"Señor, ¿quién habitará en tu tabernáculo? ¿Quién residirá en tu monte santo? El que camina en integridad y hace justicia, y habla verdad en su corazón. El que no calumnia con su lengua..."',
        r: 'Reflexión: El internet facilita el chisme y los comentarios malintencionados bajo el anonimato. La santidad en el siglo XXI también se mide por la pureza de lo que escribes.',
        c: '⚡ RETO: Pasa las próximas 24 horas sin publicar críticas, quejas o comentarios negativos en ningún chat.'
    },
    {
        v: 'SALMO 16\n"Guárdame, oh Dios, porque en ti he confiado. Dijera mi alma al Señor: Tú eres mi Señor; no hay para mí bien fuera de ti... El Señor es la porción de mi herencia y de mi copa; tú sustentas mi suerte. Las cuerdas me cayeron en lugares deleitosos..."',
        r: 'Reflexión: Buscar la felicidad fuera de Dios en tendencias efímeras deja el alma insatisfecha. Él es la verdadera riqueza que colma los deseos más profundos de tu juventud.',
        c: '⚡ RETO: Dedica 5 minutos de tu jornada a leer una página del Evangelio y meditarla.'
    },
    {
        v: 'SALMO 19\n"Los cielos cuentan la gloria de Dios, y el firmamento anuncia la obra de sus manos... La ley del Señor es perfecta, que convierte el alma; el testimonio del Señor es fiel, que hace sabio al sencillo..."',
        r: 'Reflexión: Dios se comunica a través de la belleza y la verdad de su palabra. Sus mandamientos no son restricciones, sino el mapa perfecto para no perderte en el ruido del mundo.',
        c: '⚡ RETO: Descarga una aplicación de la Biblia Católica o del Catecismo y colócala en tu pantalla de inicio.'
    },
    {
        v: 'SALMO 23\n"El Señor es mi pastor, nada me faltará. En lugares de delicados pastos me hará descansar; junto a aguas de reposo me pastoreará. Confortará mi alma; me guiará por sendas de justicia por amor de su nombre..."',
        r: 'Reflexión: No necesitas la aprobación constante de la sociedad ni acumular éxitos virtuales para estar completo. Teniendo a Cristo como guía, tu vida está plenamente resguardada.',
        c: '⚡ RETO: Reza el Salmo 23 completo pausadamente, ofreciéndoselo por las vocaciones sacerdotales.'
    },
    {
        v: 'SALMO 25\n"A ti, oh Señor, levantaré mi alma. Dios mío, en ti confío; no sea yo avergonzado... Muéstrame, oh Señor, tus caminos; enséñame tus sendas. Encamíname en tu verdad, y enséñame, porque tú eres el Dios de mi salvación..."',
        r: 'Reflexión: En la juventud es fácil perder el rumbo debido a las malas influencias digitales. Pedirle dirección al Señor de corazón es el acto más maduro que puedes realizar.',
        c: '⚡ RETO: Escribe en una nota interna de tu cel una petición sincera pidiéndole al Espíritu Santo discernimiento.'
    },
    {
        v: 'SALMO 27\n"El Señor es mi luz y mi salvación; ¿de quién temeré? El Señor es la fortaleza de mi vida; ¿de quién he de atemorizarme?... Una cosa he demandado al Señor, esta buscaré; que esté yo en la casa del Señor todos los días de mi vida..."',
        r: 'Reflexión: El aislamiento y los miedos modernos se disipan cuando reconocemos que la presencia del Señor es un escudo inquebrantable frente a cualquier adversidad cotidiana.',
        c: '⚡ RETO: Visita el Sagrario de tu parroquia esta semana y pasa 10 minutos en adoración silenciosa.'
    },
    {
        v: 'SALMO 30\n"Te exaltaré, oh Señor, porque me has librado... Señor Dios mío, clamé a ti, y me sanaste. Oh Señor, hiciste subir mi alma del Seol... Cambiaste mi lamento en baile; desataste mi cilicio, y me ceñiste de alegría..."',
        r: 'Reflexión: Dios tiene el poder absoluto de transformar tus fracasos, vicios y tristezas ocultas en una alegría auténtica que no requiere de filtros de pantalla para brillar.',
        c: '⚡ RETO: Realiza un acto de caridad u ofrece una palabra de aliento a un amigo que sepas que la está pasando mal.'
    },
    {
        v: 'SALMO 32\n"Bienaventurado aquel cuya transgresión ha sido perdonada, y cubierto su pecado... Mientras callé, se envejecieron mi huesos en mi gemir todo el día... Mi pecado te declaré, y no encubrí mi iniquidad... ¡Tú eres mi refugio!..."',
        r: 'Reflexión: Esconder nuestros errores nos carcome por dentro. El Sacramento de la Confesión borra tu pasado y te devuelve la ligereza de un corazón completamente limpio.',
        c: '⚡ RETO: Planifica y acude a confesarte de manera presencial con un sacerdote en los próximos días.'
    },
    {
        v: 'SALMO 34\n"Bendeciré al Señor en todo tiempo; su alabanza estará de continuo en mi boca... Busqué al Señor, y él me oyó, y de todos mis temores me libró. Los que miraron a él fueron alumbrados, y sus rostros no fueron avergonzados..."',
        r: 'Reflexión: Acudir a Dios en los momentos de temor o indebida presión social te garantiza una luz clara que disipa la confusión y resguarda tu integridad personal.',
        c: '⚡ RETO: Antes de cada comida del día de hoy, realiza la debida oración de bendición de los alimentos de forma consciente.'
    },
    {
        v: 'SALMO 37\n"No te alteres a causa de los malignos, ni tengas envidia de los que hacen iniquidad... Encomienda al Señor tu camino, y confía en él; y él actuará. Exhibirá tu justicia como la luz, y tu derecho como el mediodía..."',
        r: 'Reflexión: Ver el éxito aparente de personas sin escrúpulos en plataformas digitales puede causar frustración. La justicia divina permanece inalterable; mantente firme en el bien.',
        c: '⚡ RETO: Evita involucrarte en debates agresivos o polémicas inútiles en redes durante tres días.'
    },
    {
        v: 'SALMO 40\n"Pacientemente esperé al Señor, y se inclinó a mí, y oyó mi clamor. Y me hizo sacar del pozo de la desesperación, del lodo cenagoso; puso mis pies sobre peña, y enderezó mis pasos. Puso luego en mi boca cántico nuevo..."',
        r: 'Reflexión: La cultura de la inmediatez digital nos vuelve intolerantes a la espera. Dios responde en el momento preciso; la paciencia fortalece el espíritu del creyente.',
        c: '⚡ RETO: Dedica un misterio del Santo Rosario ofreciéndolo por la paciencia en tus pruebas actuales.'
    },
    {
        v: 'SALMO 42\n"Como el ciervo brama por las corrientes de las aguas, así clama por ti, oh Dios, el alma mía. Mi alma tiene sed de Dios, del Dios vivo; ¿cuándo vendré, y me presentaré delante de Dios?..."',
        r: 'Reflexión: Ese vacío interior tras horas de navegación web no es más que sed de infinito. Ningún contenido creado por el hombre puede saciar un alma diseñada para Dios.',
        c: '⚡ RETO: Bebe un vaso de agua y úsalo como recordatorio para rezar: "Jesús, sacia mi alma con tu gracia".'
    },
    {
        v: 'SALMO 46\n"Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones. Por tanto, no temeremos, aunque la tierra sea removida... Quedaos quietos, y sabed que yo soy Dios..."',
        r: 'Reflexión: El constante bombardeo de malas noticias y desastres en internet puede sembrar pánico. Dios sigue al control del universo; mantén la serenidad en la oración.',
        c: '⚡ RETO: Pasa 10 minutos en completo silencio absoluto en tu habitación, contemplando la grandeza de Dios.'
    },
    {
        v: 'SALMO 51\n"Ten piedad de mí, oh Dios, conforme a tu misericordia... Lava por completo mi maldad, y límpiame de mi pecado... Crea en mí, oh Dios, un corazón limpio, y renueva un espíritu recto dentro de mí..."',
        r: 'Reflexión: El Salmo penitencial por excelencia. Caer en la tentación hiere nuestra alma, pero reconocer la falta con dolor sincero abre las puertas a una renovación espiritual total.',
        c: '⚡ RETO: Reza el Acto de Contrición de rodillas al terminar tu día como muestra de arrepentimiento.'
    },
    {
        v: 'SALMO 56\n"Ten misericordia de mí, oh Dios, porque me devoraría el hombre... En el día que temo, yo en ti confío. En Dios alabaré su palabra; en Dios he confiado; no temeré; ¿qué puede hacerme el mortal?..."',
        r: 'Reflexión: La presión de grupo en entornos escolares o digitales puede ser abrumadora. Recordar que tu alma le pertenece a Dios te da el coraje para no ceder ante el pecado.',
        c: '⚡ RETO: Comparte un mensaje de fe, una frase de un santo o un pasaje bíblico en tus redes sin temor al qué dirán.'
    },
    {
        v: 'SALMO 62\n"En Dios solamente está acallada mi alma; de él viene mi salvación. Él solamente es mi roca y mi salvación; es mi refugio, no resbalaré mucho... Alma mía, en Dios solamente reposa..."',
        r: 'Reflexión: Buscamos refugio en el entretenimiento digital para evadir los problemas cotidianos. El único descanso verdadero y restaurador para tu mente se encuentra en el Señor.',
        c: '⚡ RETO: Realiza una breve visita espiritual al Sagrario desde tu mente, ofreciéndole tus agobios.'
    },
    {
        v: 'SALMO 63\n"Dios, Dios mío eres tú; de madrugada te buscaré; mi alma tiene sed de ti, mi carne te anhela, en tierra seca y árida donde no hay aguas... Porque mejor es tu misericordia que la vida; mis labios te alabarán..."',
        r: 'Reflexión: Iniciar el día revisando las notificaciones del cel satura tu mente desde temprano. Darle los primeros pensamientos de la mañana al Creador cambia toda tu jornada.',
        c: '⚡ RETO: Mañana, antes de tocar tu celular al despertar, ponte de rodillas y reza un Ofrecimiento del Día.'
    },
    {
        v: 'SALMO 71\n"En ti, oh Señor, me he refugiado; no sea yo avergonzado jamás... Sé para mí una roca de refugio, adonde recurra yo continuamente... Porque tú, oh Señor Dios, eres mi esperanza, mi seguridad desde mi juventud..."',
        r: 'Reflexión: Consagrar la juventud al Señor es la inversión más valiosa de tu vida. Él resguarda tus metas, tus afectos y tu futuro de las trampas del enemigo.',
        c: '⚡ RETO: Ofrece tres Avemarías por la pureza y fidelidad de todos los jóvenes de tu grupo de Confirmación.'
    },
    {
        v: 'SALMO 73\n"Ciertamente es bueno Dios para con Israel... En cuanto a mí, casi se deslizaron mi pies... Porque tuve envidia de los arrogantes, viendo la prosperidad de los impíos... Hasta que entrando en el santuario de Dios, comprendí el fin de ellos..."',
        r: 'Reflexión: Comparar tu realidad con la aparente opulencia impía de influencers genera amargura. Al acercarte a la Eucaristía, redescubres el valor de la vida eterna.',
        c: '⚡ RETO: Asiste a la Santa Misa esta semana, prestando especial atención a las lecturas proclamadas.'
    },
    {
        v: 'SALMO 84\n"¡Cuán amables son tus moradas, oh Señor de los ejércitos! Anhela mi alma y aun ardientemente desea los atrios del Señor... Porque mejor es un día en tus atrios que mil fuera de ellos..."',
        r: 'Reflexión: Pasar horas frente a la pantalla agota el espíritu. Un solo instante en comunión íntima con Dios en su templo renueva tus energías de manera sobrenatural.',
        c: '⚡ RETO: Pasa por una iglesia católica cercana, entra y arrodíllate con reverencia un momento.'
    },
    {
        v: 'SALMO 86\n"Inclina, oh Señor, tu oído, y escúchame, porque estoy pobre y menesteroso... Alegra el alma de tu siervo, porque a ti, oh Señor, levanto mi alma. Porque tú, Señor, eres bueno y perdonador..."',
        r: 'Reflexión: Dios jamás ignora un corazón que acude a Él con humildad sincera. Sus oídos están constantemente abiertos a tus peticiones, sin necesidad de conexión wifi.',
        c: '⚡ RETO: Enciende una vela en casa y realiza una oración familiar pidiendo por las necesidades del hogar.'
    },
    {
        v: 'SALMO 91\n"El que habita al amparo del Altísimo morará bajo la sombra del Omnipotente. Diré yo al Señor: Esperanza mía, y castillo mío; mi Dios, en quien confiaré. Él te librará del lazo del cazador..."',
        r: 'Reflexión: Este célebre salmo de protección te recuerda que, ante cualquier peligro físico o espiritual, la gracia divina te envuelve como un escudo impenetrable.',
        c: '⚡ RETO: Memoriza los primeros dos versículos del Salmo 91 y recítalos ante momentos de temor o tentación.'
    },
    {
        v: 'SALMO 95\n"Venid, aclamemos alegremente al Señor; cantemos con júbilo a la roca de nuestra salvación... Venid, adoremos y postrémonos; arrodillémonos delante del Señor nuestro Hacedor..."',
        r: 'Reflexión: La alabanza a Dios debe ser expresada con alegría y respeto corporal. La postura física en la oración (como arrodillarse) manifiesta la disposición del alma.',
        c: '⚡ RETO: Realiza una genuflexión bien hecha (tocando el suelo con la rodilla derecha) al pasar frente al Sagrario.'
    },
    {
        v: 'SALMO 100\n"Cantad alegres a Dios, habitantes de toda la tierra. Servid al Señor con alegría; venid ante su presencia con regocijo. Reconoced que el Señor es Dios; él nos hizo, y no nosotros a nosotros mismos..."',
        r: 'Reflexión: No somos creadores de nuestra propia existencia ni dueños absolutos de la verdad. Pertenecemos a un Dios amoroso que vela por nosotros como su propio rebaño.',
        c: '⚡ RETO: Realiza tus tareas de estudio o trabajo del día con una sonrisa y sin quejarte, por amor a Dios.'
    },
    {
        v: 'SALMO 103\n"Bendice, alma mía, al Señor, y bendiga todo mi ser su santo nombre. Bendice, alma mía, al Señor, y no olvides ninguno de sus beneficios. Él es quien perdona todas tus iniquidades..."',
        r: 'Reflexión: La ingratitud endurece el corazón. Hacer un recuento diario de las bendiciones que Dios te otorga evita que caigas en la constante insatisfacción del mundo moderno.',
        c: '⚡ RETO: Escribe una lista de 5 favores concretos que Dios te haya concedido este año y agradécelos.'
    },
    {
        v: 'SALMO 112\n"Bienaventurado el hombre que teme al Señor, y en sus mandamientos se deleita en gran manera... No tendrá temor de malas noticias; su corazón está firme, confiado en el Señor..."',
        r: 'Reflexión: El temor de Dios no es miedo, sino un profundo respeto filial que te aleja del pecado. Quien vive en gracia divina no se perturba ante las alarmas o incertidumbres del mañana.',
        c: '⚡ RETO: Lee los 10 Mandamientos y reflexiona cuál de ellos necesitas reforzar con urgencia en tu vida.'
    },
    {
        v: 'SALMO 116\n"Amo al Señor, pues ha oído mi voz y mis súplicas... Estaba yo postrado y me salvó. Vuelve, alma mía, a tu reposo, porque el Señor te ha hecho bien. Pues tú has librado mi alma de la muerte..."',
        r: 'Reflexión: Dios rescata nuestra alma del lodo del pecado y de las caídas recurrentes. El agradecimiento se demuestra manteniendo una vida sacramental activa y fiel.',
        c: '⚡ RETO: Ofrece la comunión de tu próxima Santa Misa en acción de gracias por tu salud y tu fe.'
    },
    {
        v: 'SALMO 119\n"¿Con qué limpiará el joven su camino? Con guardar tu palabra. Con todo mi corazón te he buscado; no me dejes desviarme de tus mandamientos. En mi corazón he guardado tus dichos, para no pecar contra ti..."',
        r: 'Reflexión: Para mantener la pureza en la juventud dentro de un mundo digital hipersexualizado, la lectura asidua de la Palabra de Dios actúa como el mejor antídoto espiritual.',
        c: '⚡ RETO: Lee un capítulo del libro de los Proverbios para adquirir sabiduría práctica para tu día.'
    },
    {
        v: 'SALMO 121\n"Alzaré mis ojos a los montes; ¿de dónde vendrá mi socorro? Mi socorro viene del Señor, que hizo los cielos y la tierra. No dará tu pie al resbaladero, ni se dormirá el que te guarda..."',
        r: 'Reflexión: En los momentos de mayor agobio o vulnerabilidad emocional, no busques respuestas en horóscopos o filosofías falsas de internet. Tu auxilio seguro proviene de Dios.',
        c: '⚡ RETO: Persignate con devoción antes de salir de tu casa, pidiendo la protección de tu Ángel de la Guarda.'
    },
    {
        v: 'SALMO 127\n"Si el Señor no edificare la casa, en vano trabajan los que la edifican; si el Señor no guardare la ciudad, en vano vela la guardia... Herencia del Señor son los hijos; cosa de estima el fruto del vientre..."',
        r: 'Reflexión: Cualquier proyecto de vida, estudios o noviazgo que construyas al margen de la ley de Dios está destinado al fracaso a largo plazo. Ponlo a Él como cimiento esencial.',
        c: '⚡ RETO: Haz una breve oración por el futuro de tus estudios y tus proyectos, poniéndolos en sus manos.'
    },
    {
        v: 'SALMO 130\n"De lo profundo, oh Señor, a ti clamo. Señor, oye mi voz; estén atentos tus oídos a la voz de mi súplica. Si tú, Señor, miraras los pecados, ¿quién, oh Señor, podría mantenerse? Pero en ti hay perdón..."',
        r: 'Reflexión: El salmo "De profundis" nos enseña que no importa qué tan bajo hayamos caído en el pecado o la adicción digital, la misericordia divina es infinitamente superior.',
        c: '⚡ RETO: Reza por las almas del Purgatorio, especialmente por los jóvenes que fallecieron desamparados.'
    },
    {
        v: 'SALMO 131\n"Señor, no se ha desvanecido mi corazón, ni mis ojos se enaltecieron; ni anduve en grandezas, ni en cosas demasiado sublimes para mí. En verdad que me he comportado y he acallado mi alma como un niño destetado de su madre..."',
        r: 'Reflexión: El orgullo y el afán de llamar la atención en redes sociales dañan la humildad. La madurez espiritual radica en la sencillez de sabernos completamente dependientes de Dios.',
        c: '⚡ RETO: Cede el paso o realiza una acción oculta de servicio en favor de alguien en casa sin presumirlo.'
    },
    {
        v: 'SALMO 138\n"Te alabaré con todo mi corazón; delante de los dioses te cantaré salmos... El Señor cumplirá su propósito en mí; tu misericordia, oh Señor, es para siempre; no desampares la obra de tus manos."',
        r: 'Reflexión: Dios ha trazado un diseño y propósito perfecto e intransferible para tu existencia. Las tendencias del internet cambian, pero el plan divino para ti permanece inalterable.',
        c: '⚡ RETO: Pídele al Espíritu Santo en una breve oración que te aclare tu verdadera vocación en la vida.'
    },
    {
        v: 'SALMO 139\n"Oh Señor, tú me has examinado y conocido. Tú has conocido mi sentarme y mi levantarme; has entendido desde lejos mis pensamientos... Porque tú formaste mis entrañas; tú me hiciste en el vientre de mi madre..."',
        r: 'Reflexión: Dios te conoce de forma absoluta, mucho más de lo que cualquier base de datos o red social pueda registrar a través de tus interacciones. Te ama desde antes de nacer.',
        c: '⚡ RETO: Medita por 3 minutos en el hecho de que Dios te pensó y te ama tal y como eres.'
    },
    {
        v: 'SALMO 141\n"Señor, a ti he clamado; apresúrate a mí; escucha mi voz cuando te invocare. Sea dada mi oración delante de ti como el incienso... Pon guarda a mi boca, oh Señor; guarda la puerta de mis labios..."',
        r: 'Reflexión: Cuidar las palabras que escribes en comentarios o mensajes directos es crucial. Que tus redes sociales sean canales de edificación y nunca de destrucción o vulgaridad.',
        c: '⚡ RETO: Elimina de tus conversaciones cotidianas cualquier palabra obscena o insulto por el día de hoy.'
    },
    {
        v: 'SALMO 142\n"Con mi voz clamo al Señor; con mi voz pido al Señor misericordia. Delante de él expongo mi queja; delante de él manifiesto mi angustia. Cuando mi espíritu se angustiaba dentro de mí, tú conociste mi senda..."',
        r: 'Reflexión: Desahogar tus problemas o frustraciones en publicaciones efímeras de internet no soluciona nada. Presentar tus dolores ante el Sagrario te garantiza consuelo real.',
        c: '⚡ RETO: Si te sientes frustrado el día de hoy, habla directamente con tus padres o un consejero en lugar de postearlo.'
    },
    {
        v: 'SALMO 143\n"Oh Señor, oye mi oración, escucha mis ruegos; respóndeme por tu fidelidad, por tu justicia... Extendí mis manos a ti; mi alma tiene sed de ti, como tierra sedienta... Enséñame a hacer tu voluntad, porque tú eres mi Dios..."',
        r: 'Reflexión: Vivir según nuestros caprichos nos conduce al vacío interior. Cumplir los mandamientos y la voluntad del Padre es la verdadera libertad del hijo de Dios.',
        c: '⚡ RETO: Ofrece un pequeño sacrificio (como no comer un dulce o privarte de un gusto) pidiendo hacer siempre la voluntad de Dios.'
    },
    {
        v: 'SALMO 144\n"Bendito sea el Señor, mi roca, quien adiestra mis manos para la batalla, y mis dedos para la guerra; misericordia mía y mi castillo, fortaleza mía y mi libertador..."',
        r: 'Reflexión: La vida cristiana es una batalla espiritual diaria contra el pecado, la pereza y las tentaciones del entorno. Dios te dota de las armas necesarias mediante los Sacramentos.',
        c: '⚡ RETO: Utiliza el agua bendita al salir o entrar a tu hogar como recordatorio de tus promesas bautismales.'
    },
    {
        v: 'SALMO 145\n"Te exaltaré, mi Dios, mi Rey, y bendeciré tu nombre eternamente y para siempre... Grande es el Señor, y digno de suprema alabanza; y su grandeza es inescrutable..."',
        r: 'Reflexión: La grandeza y el poder del Creador superan todo entendimiento humano. Dedicar tiempo de nuestra jornada a reconocer su señorío purifica y eleva el alma.',
        c: '⚡ RETO: Alaba al Señor rezando un "Gloria al Padre, al Hijo y al Espíritu Santo" de manera pausada.'
    },
    {
        v: 'SALMO 146\n"Alaba, oh alma mía, al Señor. Alabaré al Señor en mi vida; cantaré salmos a mi Dios mientras viva. No confiéis en los príncipes, ni en hijo de hombre, porque no hay en él salvación..."',
        r: 'Reflexión: Depositar tu seguridad y esperanza en ideologías de moda, líderes de opinión virtuales o bienes materiales te defraudará. Solo la Palabra del Señor permanece inmutable.',
        c: '⚡ RETO: Realiza una lectura espiritual de 5 minutos sobre la vida de un santo joven (como San José Sánchez del Río o el Beato Carlo Acutis).'
    },
    {
        v: 'SALMO 147\n"Alabad al Señor, porque es bueno cantar salmos a nuestro Dios... Él sana a los quebrantados de corazón, y venda sus heridas. Él cuenta el número de las estrellas; a todas ellas llama por sus nombres..."',
        r: 'Reflexión: Si cargas con heridas producto del rechazo, el acoso escolar o rupturas familiares, ponlas en las manos de Jesús. Él tiene el bálsamo exacto para restaurar tu paz.',
        c: '⚡ RETO: Escribe una carta breve a Dios contándole aquello que te hirió en el pasado y déjaselo a sus pies en oración.'
    },
    {
        v: 'SALMO 148\n"Alabad al Señor desde los cielos; alabadle en las alturas. Alabadle, todos sus ángeles; alabadle, todos sus ejércitos. Alabadle, sol y luna; alabadle, todas las lucientes estrellas..."',
        r: 'Reflexión: Toda la creación alaba al Creador por su sola existencia. Como ser consciente y dotado de libertad, tu mayor privilegio es unirte a esa alabanza universal de forma voluntaria.',
        c: '⚡ RETO: Escucha una pieza de música sacra o canto gregoriano por unos minutos y eleva tu mente a Dios.'
    },
    {
        v: 'SALMO 149\n"Cantad al Señor cántico nuevo; su alabanza sea en la congregación de los santos. Alégrese Israel en su Hacedor... Alaben su nombre con danza; con pandero y arpa canten a él..."',
        r: 'Reflexión: La fe católica no es aburrida ni lúgubre; es una celebración viva y alegre. Vivir la fe en comunidad dentro de tu grupo de Confirmación fortalece tu caminar espiritual.',
        c: '⚡ RETO: Saluda con genuina alegría y entusiasmo a tus compañeros en la próxima sesión formativa.'
    },
    {
        v: 'SALMO 150\n"Alabad a Dios en su santuario; alabadle en la magnificencia de su firmamento. Alabadle por sus proezas; alabadle conforme a la muchedumbre de su grandeza... Todo lo que respira alabe al Señor. ¡Aleluya!"',
        r: 'Reflexión: El broche de oro del salterio. Una invitación absoluta a que cada aspecto de tu vida cotidiana —incluyendo tu actividad digital— sea un reflejo de alabanza y gloria al Señor.',
        c: '⚡ RETO: Concluye este momento guardando tu celular y rezando un Padre Nuestro, un Ave María y un Gloria en acción de gracias.'
    }
];

function mostrarResultado(datos) {
    document.getElementById('display').style.display = 'block';
    document.getElementById('box-verse').innerText = datos.v;
    document.getElementById('box-reflection').innerText = datos.r;
    document.getElementById('box-challenge').innerText = datos.c;
}

function cargarEmocion(emo) {
    mostrarResultado(emociones[emo]);
}

function cargarSalmoAleatorio() {
    const index = Math.floor(Math.random() * salmos.length);
    mostrarResultado(salmos[index]);
}