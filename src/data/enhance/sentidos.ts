import type { QuestionBoost } from "../question-enhance";

export const BOOST: Record<string, QuestionBoost> = {
  "sen-q1": {
    simple:
      "La capa vascular del ojo (la del medio) es la úvea: coroides atrás, cuerpo ciliar en medio e iris adelante.",
    why: "Es la capa que nutre al ojo y controla luz y enfoque: la coroides alimenta, el ciliar produce humor y enfoca, y el iris regula la pupila.",
    trap: "La esclera es la cubierta blanca fibrosa; la retina neural es la capa interna que ve. Úvea = la vascular del medio.",
    mechanism:
      "La úvea es la túnica vascular media del globo: la coroides (rica en vasos y melanina, nutre la retina externa), el cuerpo ciliar (produce humor acuoso y acomoda el cristalino) y el iris (diafragma muscular que regula la pupila). Su pigmento absorbe la luz dispersa dentro del ojo.",
    whyNot:
      "La esclera es la túnica fibrosa externa, blanca y resistente, sin función vascular principal. La retina neural es la capa interna fotosensible. La conjuntiva es una mucosa superficial que cubre la esclera anterior y los párpados.",
    keyPoint:
      "Úvea = coroides + cuerpo ciliar + iris: la capa vascular y pigmentada del ojo.",
  },
  "sen-q2": {
    simple:
      "El último eslabón de la cadena de huesecillos toca la ventana oval: es el estribo.",
    why: "La cadena martillo-yunque-estribo transmite y amplifica la vibración del tímpano hacia la cóclea para que el sonido entre al oído interno.",
    trap: "La trompa faringotimpánica (de Eustaquio) no es un hueso: ventila el oído medio e iguala presiones.",
    mechanism:
      "El martillo contacta la membrana timpánica, el yunque transmite la vibración y el estribo (el hueso más pequeño del cuerpo) apoya su platina en la ventana oval, empujando la perilinfa coclear. La relación de palancas y de áreas amplifica la presión unas 22 veces respecto a la que llega por aire.",
    whyNot:
      "Martillo y yunque están antes en la cadena: ninguno toca la ventana oval. La trompa faringotimpánica es un conducto que ventila el oído medio con la nasofaringe, no un huesecillo.",
    keyPoint: "Cadena: martillo → yunque → estribo apoyado en la ventana oval.",
  },
  "sen-q3": {
    simple:
      "La fóvea es el centro de la retina dedicado a ver colores y detalles: ahí solo hay conos.",
    why: "Centralizar los conos en la fóvea da máxima agudeza y visión cromática justo en el punto que miramos.",
    trap: "Los bastones dominan la periferia y ven en penumbra; en la fóvea central no hay bastones.",
    mechanism:
      "La fóvea central de la mácula contiene exclusivamente conos, densamente empaquetados y con las capas internas desplazadas, portadores de yodopsinas para el color (rojo, verde y azul) y conectados casi 1:1 con bipolares y ganglionares: máxima resolución. Los bastones predominan fuera de la fóvea, con rodopsina y alta convergencia.",
    whyNot:
      "Los bastones son periféricos y sirven para la penumbra monocromática. Las células ganglionares son neuronas de salida que llevan la señal al nervio óptico, no fotorreceptores. Las horizontales son interneuronas laterales de la retina.",
    keyPoint:
      "Fóvea = solo conos: color y máxima agudeza en el centro de la mirada.",
  },
  "sen-q4": {
    simple:
      "El gusto vive en las papilas de la lengua: ahí están los botones gustativos.",
    why: "Las papilas fungiformes, foliadas y circunvaladas alojan los botones; las filiformes solo dan textura.",
    trap: "Las papilas filiformes parecen alfombra gustativa, pero no tienen botones: son táctiles y mecánicas.",
    mechanism:
      "Cada botón gustativo es un conjunto de células receptoras en el epitelio de las papilas circunvaladas (las más numerosas, en la V terminal de la lengua), fungiformes (distribuidas por el dorso) y foliadas (bordes posteriores). Las células gustativas captan moléculas disueltas y sinaptan con fibras de los nervios VII, IX y X. Las filiformes, las más numerosas, no tienen botones.",
    whyNot:
      "El epitelio olfatorio capta olores, no sabores. El paladar duro tiene botones escasos, pero el sitio clásico y agrupado es el de las papilas linguales. Los senos paranasales no tienen ninguna función gustativa.",
    keyPoint:
      "Botones gustativos en circunvaladas, fungiformes y foliadas (nunca en las filiformes).",
  },
  "sen-q5": {
    simple:
      "Lo que cruza en el quiasma óptico es lo que viene del lado nasal de cada retina.",
    why: "El cruce hace que cada hemisferio reciba el campo visual contrario completo de ambos ojos, base de la visión binocular.",
    trap: "Las fibras temporales no cruzan: siguen del mismo lado. Por eso una lesión del quiasma quita la visión lateral de ambos ojos.",
    mechanism:
      "Las fibras de la retina nasal (que reciben el campo visual temporal) cruzan en el quiasma óptico hacia el tracto óptico contralateral; las de la retina temporal (campo nasal) permanecen ipsilaterales. Así, cada corteza visual recibe el hemicampo contralateral de ambos ojos (vía retinogeniculada: cuerpo geniculado lateral → radiación óptica → corteza estriada).",
    whyNot:
      "Las temporales no cruzan: siguen ipsilaterales en el tracto óptico. No cruzan «solo las de la fóvea»: cruza toda la mitad nasal de cada retina. El cuerpo geniculado lateral está después del quiasma, ya en la vía relevada.",
    keyPoint:
      "Cruza la nasal; la temporal no. Cada hemisferio ve el campo visual contrario.",
  },
  "sen-q6": {
    simple:
      "En el glaucoma de ángulo abierto el desagüe del ojo se va tapando poco a poco, sube la presión y daña el nervio óptico en silencio.",
    why: "Nadie nota el drenaje fallar: el daño es progresivo e irreversible, por eso se busca midiendo la presión y el campo visual.",
    trap: "La catarata opaca el cristalino (no sube la presión) y el déficit de vitamina A causa ceguera nocturna, no glaucoma.",
    mechanism:
      "El humor acuoso se produce en los procesos ciliares y drena por la malla trabecular (espacios de Fontana) hacia el conducto de Schlemm. En el glaucoma crónico de ángulo abierto la resistencia trabecular aumenta sin que el ángulo se cierre: la presión intraocular supera unos 21 mmHg y comprime los axones ganglionares en la papila (excavación), con pérdida tubular progresiva del campo visual.",
    whyNot:
      "La opacidad del cristalino es catarata. El desprendimiento de retina separa los fotorreceptores del epitelio pigmentario (destellos y cortina visual), sin elevar la presión. El déficit de vitamina A agota la rodopsina y causa ceguera nocturna.",
    keyPoint:
      "Glaucoma de ángulo abierto = desagüe trabecular lento → presión alta → nervio óptico dañado.",
  },
  "sen-q7": {
    mechanism:
      "El nervio troclear (IV) inerva únicamente el oblicuo superior, que abduce, deprime y rota internamente el ojo, pasando por la polea (tróclea) que le da su nombre. Si falla, el ojo no baja al mirar abajo y adentro (leer, bajar escaleras), con diplopía vertical e inclinación compensadora de la cabeza.",
    whyNot:
      "El recto medial lo inerva el oculomotor (III), junto con el recto superior, el recto inferior y el oblicuo inferior. El recto lateral depende del abducens (VI). La regla LR6 SO4 lo resume: lateral = VI, oblicuo superior = IV, el resto = III.",
    keyPoint:
      "LR6 SO4: recto lateral = VI, oblicuo superior = IV, todo lo demás = III.",
  },
  "sen-q8": {
    mechanism:
      "El conducto auditivo externo mide unos 2.5 cm y tiene forma de S: un tercio lateral cartilaginoso y dos tercios mediales óseos, con un estrechamiento (istmo) intermedio. En el adulto, traccionar el pabellón hacia arriba y atrás (hacia las 10–11 de la carátula) alinea los segmentos y permite ver el tímpano; en el lactante el conducto es más corto y horizontal, y la tracción es hacia abajo y atrás.",
    whyNot:
      "Hacia adelante no endereza la curva en S en ninguna edad. Hacia abajo en el adulto curva aún más el segmento cartilaginoso. La dirección útil es arriba y atrás en el adulto, y abajo y atrás en el niño pequeño.",
    keyPoint: "Adulto: arriba y atrás. Bebé: abajo y atrás.",
  },
  "sen-q9": {
    mechanism:
      "Los procesos ciliares tienen un epitelio cúbico doble (pigmentado y no pigmentado) que secreta activamente el humor acuoso hacia la cámara posterior. El músculo ciliar, al contraerse, relaja las fibras zonulares de Zinn y el cristalino elástico se redondea: es la acomodación para la visión cercana. El humor acuoso nutre la córnea y el cristalino, que son avasculares.",
    whyNot:
      "La coroides nutre la retina externa, no produce humor acuoso. El epitelio pigmentario de la retina absorbe luz y fagocita discos. La cápsula del cristalino es su membrana basal: no secreta ni se contrae para cambiar su forma.",
    keyPoint:
      "Cuerpo ciliar = fábrica de humor acuoso y músculo de la acomodación.",
  },
  "sen-q10": {
    mechanism:
      "Bajo la cápsula anterior hay un epitelio cúbico simple; en la zona ecuatorial sus células se dividen, se alargan en fibras, sintetizan cristalinas y pierden el núcleo y los organelos para volverse transparentes. Las fibras nuevas empujan a las viejas hacia el centro (núcleo del cristalino): el cristalino crece toda la vida y su núcleo viejo es el que se opacifica en la catarata senil nuclear.",
    whyNot:
      "El cristalino no tiene fibroblastos ni pericitos: es avascular y está encerrado en su cápsula. El epitelio pigmentario pertenece a la retina y al iris, no fabrica fibras del cristalino. Solo el epitelio anterior ecuatorial se transforma en fibra.",
    keyPoint:
      "Las fibras del cristalino nacen del epitelio anterior ecuatorial, toda la vida, y nunca se pierden.",
  },
  "sen-q11": {
    mechanism:
      "En la oscuridad, el GMPc mantiene abiertos los canales de Na+ y Ca2+ del segmento externo: el fotorreceptor está relativamente despolarizado (unos -40 mV) y libera glutamato de forma tónica. La luz isomeriza el retinal (11-cis a todo-trans), la rodopsina activada estimula a la transducina (proteína G) y esta a la fosfodiesterasa del GMPc: cae el GMPc, se cierran los canales, el fotorreceptor se hiperpolariza y libera menos glutamato, modulando a las células bipolares. Es la única cascada sensorial en la que el estímulo disminuye la señal del receptor.",
    whyNot:
      "El GMPc no aumenta con la luz: cae por acción de la fosfodiesterasa. El fotorreceptor no se despolariza ni libera más glutamato: se hiperpolariza y libera menos. Y no aumenta la entrada de calcio: los canales de Ca2+ se cierran. El potencial de acción nace después, en la célula ganglionar.",
    keyPoint:
      "Luz → cae el GMPc → se cierran los canales → hiperpolarización → menos glutamato.",
  },
  "sen-q12": {
    mechanism:
      "El ojo miope tiene exceso de poder refractivo para su longitud: el globo es largo (miopía axial) o la córnea demasiado curva, así que los rayos paralelos convergen delante de la retina. La lente bicóncava diverge los rayos antes de que entren al ojo y desplaza el foco hacia atrás, sobre la retina. La hipermetropía es lo contrario (globo corto, imagen detrás de la retina) y se corrige con lente convexa.",
    whyNot:
      "El globo corto con la imagen detrás de la retina es hipermetropía, no miopía. La pérdida de elasticidad del cristalino con la edad es presbicia: falla la acomodación de cerca, no es un error refractivo de lejos. La descripción completa del globo largo con lente divergente es justo el mecanismo miope.",
    keyPoint:
      "Miope = imagen delante → lente bicóncava (resta). Hipermétrope = imagen detrás → convexa (suma).",
  },
  "sen-q13": {
    mechanism:
      "Cada conducto semicircular tiene en su base una ampolla con la cresta ampular: células ciliadas cuya cúpula gelatinosa se opone al techo de la ampolla. Al rotar la cabeza, la endolinfa se mueve por inercia y desvía la cúpula, inclinando los cilios (quinocilio y estereocilios): potencial receptor proporcional a la aceleración angular en el plano del canal. Tres canales por lado cubren los tres planos de rotación.",
    whyNot:
      "Las máculas del utrículo y el sáculo, con sus otolitos, detectan gravedad y aceleración lineal, no rotación. La membrana basilar de la cóclea responde al sonido por ondas de perilinfa. La vibración del estribo en la ventana oval pertenece a la vía auditiva, no a la vestibular angular.",
    keyPoint:
      "Canales semicirculares (cresta + cúpula) = rotación. Máculas = gravedad y traslación.",
  },
  "sen-q14": {
    mechanism:
      "Otolitos desprendidos de la mácula del utrículo (por edad, traumatismo o neuritis previa) migran a un canal semicircular, casi siempre el posterior. Al girar en la cama o mirar hacia arriba, la flotación de los otolitos desvía la cúpula como si la cabeza rotara: crisis de vértigo de menos de un minuto con nistagmo torsional, sin síntomas auditivos ni neurológicos. Se confirma con la maniobra de Dix-Hallpike y se trata reposicionando los otolitos con la maniobra de Epley.",
    whyNot:
      "La enfermedad de Ménière dura de minutos a horas y cursa con hipoacusia fluctuante y acúfeno, no con crisis posicionales aisladas. La neuritis vestibular da vértigo continuo de horas a días tras un cuadro viral, sin componente posicional breve. La hipoacusia súbita isquémica da pérdida auditiva, no vértigo posicional puro.",
    keyPoint:
      "Vértigo de menos de 1 minuto al acostarse o girar, con audición normal = VPPB: Dix-Hallpike y Epley.",
  },
  "sen-q15": {
    mechanism:
      "En la hipoacusia de conducción el sonido no llega bien por vía aérea (cerumen, otitis media, perforación timpánica, otosclerosis), pero el oído interno está íntegro: la conducción ósea supera a la aérea (Rinne negativo en el oído enfermo) y el Weber se lateraliza hacia ese oído, porque el ruido ambiental que no entra por el aire sí vibra el cráneo. En la neurosensorial ocurre lo contrario: Rinne positivo y Weber hacia el oído sano.",
    whyNot:
      "La neurosensorial derecha daría Rinne positivo y Weber hacia la izquierda (el oído sano). La de conducción izquierda lateralizaría el Weber a la izquierda, con Rinne negativo en ese lado. Todo coincide con una de conducción derecha.",
    keyPoint:
      "Conducción: Rinne negativo + Weber al enfermo. Neurosensorial: Rinne positivo + Weber al sano.",
  },
  "sen-q16": {
    mechanism:
      "Las máculas del utrículo (horizontal) y el sáculo (vertical) están cubiertas por la membrana otolítica: una capa gelatinosa con cristales de carbonato de calcio (otolitos u otoconia) que descansan sobre los cilios de las células ciliadas. Por su peso e inercia, la membrana se desplaza con la gravedad y la aceleración lineal, inclinando los cilios en la dirección del movimiento. Los otolitos desplazados son la base del vértigo posicional paroxístico benigno.",
    whyNot:
      "La cúpula de la cresta ampular es gelatinosa y no contiene otolitos: detecta rotación en los canales semicirculares. La membrana tectoria cubre el órgano de Corti y vibra con el sonido. La membrana de Reissner separa la endolinfa de la perilinfa en la cóclea, tampoco lleva otolitos.",
    keyPoint:
      "Otolitos en la membrana otolítica de las máculas: gravedad y aceleración lineal.",
  },
  "h-q14_1": {
    mechanism:
      "La túnica fibrosa (esclerocorneal) es la cubierta externa del globo: la esclerótica opaca ocupa los 5/6 posteriores (colágena desordenada que protege y ancla los músculos extraoculares) y la córnea transparente el 1/6 anterior (colágena paralela y avascular, que refracta la luz). Su zona de unión es el limbo esclerocorneal, donde se alojan la malla trabecular y el conducto de Schlemm.",
    whyNot:
      "Coroides y cuerpo ciliar pertenecen a la túnica vascular (úvea), no a la fibrosa. La retina neural es la capa interna y el iris es parte de la úvea. La cápsula de Tenon es fascia externa y el humor vítreo rellena la cavidad posterior: ninguno forma esta túnica.",
    keyPoint:
      "Fibrosa = esclerótica 5/6 + córnea 1/6, unidas en el limbo esclerocorneal.",
  },
  "h-q14_2": {
    mechanism:
      "De adelante atrás: epitelio anterior plano estratificado no queratinizado (se regenera y da la superficie óptica lisa), membrana de Bowman (colágena tipo I acelular, sin células), estroma (90% del grosor, láminas paralelas ortogonales de colágena I con queratocitos), membrana de Descemet (colágena IV y VII secretada por el endotelio) y endotelio corneal plano simple posterior, cuya bomba Na+/K+ deshidrata el estroma para mantener la transparencia.",
    whyNot:
      "La membrana de Bruch pertenece al complejo retina-coroides. La lámina fusca es supracoroidea. La coriocapilar y la capa plexiforme son retinianas/coroideas. El orden correcto es Bowman arriba, justo bajo el epitelio, y Descemet abajo, justo sobre el endotelio.",
    keyPoint:
      "ABCDE corneal: Anterior, Bowman, estroma (Colágeno 90%), Descemet, Endotelio.",
  },
  "h-q14_3": {
    mechanism:
      "Los procesos ciliares secretan activamente el humor acuoso hacia la cámara posterior; pasa por la pupila a la cámara anterior, nutre la córnea y el cristalino avasculares y drena en el ángulo iridocorneal por la malla trabecular (espacios de Fontana) hacia el conducto de Schlemm (seno venoso escleral) y de ahí a las venas episclerales. Ese equilibrio entre producción y drenaje fija la presión intraocular normal (10–21 mmHg).",
    whyNot:
      "La glándula lagrimal produce lágrimas que drenan por el conducto nasolagrimal: es otro sistema. Los hialocitos son macrófagos del vítreo, no secretores de humor acuoso. El epitelio pigmentario retiniano no lo produce y la coriocapilar está en el fondo, sin conexión con el conducto de Schlemm.",
    keyPoint:
      "Nace en los procesos ciliares y drena por la trabécula hacia Schlemm. Si se tapa: glaucoma.",
  },
  "h-q14_4": {
    mechanism:
      "Para la visión cercana, el músculo ciliar circular se contrae y avanza hacia el ecuador del cristalino: la tensión de las fibras zonulares de Zinn disminuye y el cristalino, por su elasticidad propia, recupera su forma redondeada y aumenta su poder dióptrico (unas 15 dioptrías adicionales). Para lejos, el ciliar se relaja, la zónula se tensa y aplana el cristalino. El reflejo de acomodación suma contracción ciliar y miosis pupilar.",
    whyNot:
      "Relajar el ciliar y tensar la zónula aplana el cristalino para ver de LEJOS, no de cerca. El dilatador de la pupila no aplana la córnea (la córnea no cambia de forma con la acomodación). La cápsula no se retrae: es el cambio de tensión zonular lo que deforma el cristalino.",
    keyPoint:
      "Cerca: ciliar contraído → zónula floja → cristalino redondo. Lejos: al revés.",
  },
  "h-q14_5": {
    mechanism:
      "Los bastones contienen rodopsina y discos membranosos completos desconectados de la membrana plasmática, con altísima sensibilidad a la luz tenue gracias a una gran convergencia sobre bipolares y ganglionares: visión escotópica monocromática. Los conos contienen yodopsinas (roja, verde y azul) en discos como invaginaciones continuas de la membrana, con visión fotópica cromática de alta agudeza, concentrados en la fóvea con conexión casi 1:1.",
    whyNot:
      "Está invertido: los bastones están fuera de la fóvea en la periferia y los conos se concentran en ella. Ambos sí tienen pigmentos visuales y ninguno hace sinapsis directa con el nervio óptico (intermedian bipolares y ganglionares). Y los discos completos separados de la membrana son de los bastones, no de los conos.",
    keyPoint:
      "Bastones = rodopsina, noche periférica. Conos = yodopsina, día y color en la fóvea.",
  },
  "h-q14_6": {
    mechanism:
      "Las glándulas tarsales (de Meibomio) son sebáceas modificadas dentro de la placa tarsal, sin folículo piloso, que secretan la capa lipídica externa de la película lagrimal (evita la evaporación de las lágrimas). Si su conducto se obstruye, el sebo se acumula y forma un granuloma lipogranulomatoso crónico e indoloro: el chalazión, que a diferencia del orzuelo no es una infección aguda.",
    whyNot:
      "Las de Moll son sudoríparas apocrinas modificadas, junto a la línea de pestañas. Las de Zeis sí están asociadas al folículo piloso: su infección produce el orzuelo. Las de Krause son lagrimales accesorias del componente acuoso, no sebáceo.",
    keyPoint:
      "Meibomio (tarso, sin folículo) se tapa → chalazión. Zeis (folículo) se infecta → orzuelo.",
  },
  "h-q14_7": {
    mechanism:
      "El estroma (sustancia propia) representa alrededor del 90% del grosor corneal (unas 450 µm de 550 µm): láminas de colágena tipo I con diámetro y espaciado regulares y queratocitos escasos entre láminas. Ese orden submicrométrico evita la dispersión de la luz, y el endotelio posterior, con sus bombas Na+/K+, mantiene la detumescencia del estroma que preserva la transparencia.",
    whyNot:
      "El epitelio mide solo unas 50 µm y el endotelio es una monocapa de unos 5 µm: ninguno puede ser el 90% del grosor. La membrana de Bowman es una fina lámina acelular subepitelial. El bloque grueso intermedio, entre Bowman y Descemet, es el estroma.",
    keyPoint:
      "90% de la córnea es estroma de colágena I paralela: ese orden la hace transparente.",
  },
  "h-q14_8": {
    mechanism:
      "El desarrollo embrionario deja los fotorreceptores orientados hacia el epitelio pigmentario (hacia atrás): la luz atraviesa primero las fibras nerviosas, las células ganglionares, las bipolares y las capas plexiformes, hasta llegar a los segmentos externos de conos y bastones. El epitelio pigmentario (capa 1, con melanina) absorbe la luz dispersa para evitar reflejos, nutre la retina externa y fagocita los segmentos de discos que se renuevan a diario. En la fóvea, las capas internas se apartan y la luz llega directa a los conos.",
    whyNot:
      "Los segmentos externos de conos y bastones miran al epitelio pigmentario, no al humor vítreo. La membrana de Bowman es corneal, no forma parte de la retina. Y la fóvea central carece de bastones: está ocupada solo por conos.",
    keyPoint:
      "Retina invertida: la luz cruza primero las neuronas y los fotorreceptores quedan al fondo, contra el pigmento negro.",
  },
  "h-q14_9": {
    mechanism:
      "En el corte palpebral se distinguen por sitio y aspecto: Meibomio son grandes glándulas sebáceas pálidas y espumosas dentro de la placa tarsal fibrosa densa, sin folículo piloso; Zeis son sebáceas pequeñas adosadas al folículo de cada pestaña; Moll son glándulas sudoríparas apocrinas tubulares de luz amplia, también junto a las pestañas. El corte se completa con el músculo orbicular estriado.",
    whyNot:
      "Ninguna está en la córnea ni en la retina. No son endocrinas sin conducto: son exocrinas que vierten al borde libre del párpado o al folículo. Y las de Moll no producen hueso: son sudoríparas apocrinas modificadas.",
    keyPoint:
      "Grande y pálida en el tarso = Meibomio; pegada a la pestaña = Zeis; tubo ancho = Moll.",
  },
  "h-q14_10": {
    mechanism:
      "La fóvea central, en el centro de la mácula lútea, desplaza lateralmente las capas internas y los vasos retinianos para exponer conos densamente empaquetados a la luz directa, cada uno conectado casi 1:1 con su bipolar y su ganglionar: su especialización es la agudeza y el color. El disco óptico (papila) es donde los axones de las células ganglionares salen por la lámina cribosa formando el nervio óptico: no hay fotorreceptores, y por eso es el punto ciego fisiológico.",
    whyNot:
      "La fóvea no contiene bastones (son periféricos y nocturnos) y el disco óptico no concentra conos azules: no tiene ninguno. No comparten la misma densidad de fotorreceptores y no hay córnea sobre el disco. El disco no produce humor vítreo (rellena la cavidad posterior) y la fóvea no drena humor acuoso (lo hace el ángulo iridocorneal).",
    keyPoint:
      "Fóvea = solo conos, máxima nitidez. Disco óptico = solo axones, punto ciego.",
  },
  "h-q14_11": {
    mechanism:
      "El humor acuoso fluye continuamente: cámara posterior → pupila → cámara anterior → malla trabecular → conducto de Schlemm → venas episclerales. Si la resistencia de la malla trabecular aumenta, la presión intraocular supera los 21 mmHg y comprime los axones de las células ganglionares en la lámina cribosa (excavación de la papila), con pérdida progresiva e irreversible del campo visual: primero periférico (visión en túnel) y al final central.",
    whyNot:
      "La córnea sana es avascular y no se opacifica por vasos en la membrana de Bowman en este escenario. El cristalino no se desprende ni hay parálisis de los conos foveales: el daño es compresivo sobre el nervio óptico. Y el humor vítreo no se reabsorbe como el acuoso: es un gel estable de recambio lentísimo.",
    keyPoint:
      "Drenaje trabecular tapado = presión alta = glaucoma que excava el disco óptico.",
  },
  "h-q14_12": {
    trap: "No es el glaucoma de ángulo abierto: ahí el ángulo está abierto pero la malla drena mal y progresa en años; el cerrado es agudo, doloroso y una urgencia.",
    mechanism:
      "En un ángulo iridocorneal estrecho, el iris en bloque pupilar se adosa al cristalino y cierra el paso del humor acuoso de la cámara posterior a la anterior; la presión resultante empuja el iris periférico contra la malla trabecular (cierre del ángulo). La producción ciliar continúa, así que la presión se dispara a 40–70 mmHg en horas, con ojo rojo y doloroso, córnea edematosa y midriasis fija, comprimiendo los axones del nervio óptico en la papila. Requiere iridotomía láser urgente para crear una vía alterna.",
    whyNot:
      "El humor vítreo no se licúa ni sale por el conducto lagrimal (ese sistema drena lágrimas, no humor intraocular). La córnea no se vasculariza en el ataque agudo: se edematiza por la presión. Y los conos no se transforman en bastones: el daño es la compresión del nervio óptico por hipertensión intraocular.",
    keyPoint:
      "Ángulo cerrado = el iris tapona el desagüe: crisis hipertensiva ocular dolorosa y cegadora.",
  },
  "h-q14_13": {
    trap: "La fóvea no tiene bastones ni coincide con el punto ciego: nitidez máxima en el centro, punto ciego en la papila nasal.",
    mechanism:
      "En la fóvea central las capas internas de la retina (fibras nerviosas, ganglionares y bipolares) y los vasos sanguíneos se desplazan lateralmente en una depresión (foveola), dejando conos delgados y densamente empaquetados directamente expuestos a la luz, cada uno conectado casi 1:1 con su célula bipolar y ganglionar. Mínima convergencia equivale a máxima resolución espacial: es la base de la visión fotópica y en color.",
    whyNot:
      "La fóvea carece de bastones y sí tiene epitelio pigmentario por detrás. No coincide con la salida del nervio óptico: eso es el disco óptico o papila, el punto ciego. Y el cristalino nunca toca la membrana de Bruch de la retina: están separados por el humor vítreo y las capas retinianas.",
    keyPoint:
      "Fóvea = capas apartadas y conos en relación 1:1: máxima agudeza visual del ojo.",
  },
};
