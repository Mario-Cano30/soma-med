import type { QuestionBoost } from "../question-enhance";

export const BOOST: Record<string, QuestionBoost> = {
  "ner-q1": {
    mechanism:
      "La raíz motora del trigémino, por su tercer ramo mandibular V3, sale del bulbo y atraviesa el foramen oval para inervar temporal, masetero y pterigoideos medial y lateral, que elevan y desplazan la mandíbula. La raíz sensitiva recoge tacto y propiocepción de la cara y de los músculos masticatorios.",
    whyNot:
      "El facial inerva los músculos de la expresión facial, no los de la masticación, y el glosofaríngeo participa en deglución y gusto del tercio posterior de la lengua. El hipogloso inerva la musculatura intrínseca y extrínseca de la lengua, por lo que tampoco mueve la mandíbula.",
    keyPoint:
      "Masticación = trigémino motor V3: temporal, masetero y pterigoideos.",
    simple:
      "Los músculos que muerden y mastican los manda el trigémino, no el facial.",
    why: "Distinguir masticación de expresión facial evita confundir parálisis facial con trastornos de la mordida.",
    trap: "El facial mueve la expresión, pero no cierra la mandíbula; eso es del trigémino.",
  },
  "ner-q2": {
    mechanism:
      "Las ramas ventrales de C5 a T1 se unen formando troncos superior, medio e inferior, que luego se dividen y forman fascículos alrededor de la arteria axilar antes de dar los nervios terminales del miembro superior.",
    whyNot:
      "C1-C4 forman el plexo cervical para cuello y hombro, no el braquial. T1-L2 y L1-S4 abarcan referencias toracolumbares y sacras ajenas al miembro superior, y no corresponden al origen único del plexo braquial.",
    keyPoint: "Plexo braquial: ramas ventrales de C5 a T1.",
    simple:
      "El plexo braquial nace de las vértebras del cuello C5 hasta la primera dorsal T1.",
    why: "Conocer su origen ayuda a localizar lesiones por niveles radiculares en el brazo.",
    trap: "C1-C4 suena cercano, pero ese es el plexo cervical, no el braquial.",
  },
  "ner-q3": {
    mechanism:
      "Cada oligodendrocito extiende prolongaciones que forman segmentos de mielina en varios axones distintos del SNC, sin lámina basal propia. La mielina compacta aumenta la resistencia internodal y permite la conducción saltatoria.",
    whyNot:
      "La célula de Schwann mieliniza en el SNP un solo segmento de un solo axón y sí tiene lámina basal. El astrocito regula potasio, glutamato y barrera hematoencefálica, y la célula ependimaria recubre ventrículos y participa en el LCR, sin mielinizar.",
    keyPoint: "SNC mielina: oligodendrocito, varios axones a la vez.",
    simple:
      "En el cerebro y la médula, quien pone la mielina es el oligodendrocito.",
    why: "Si se pierde mielina central, como en esclerosis múltiple, la conducción se enlentece o bloquea.",
    trap: "Schwann es periferia, oligodendrocito es sistema nervioso central.",
  },
  "ner-q4": {
    mechanism:
      "En los ventrículos, capilares fenestrados de los plexos coroideos filtran plasma y su epitelio ependimario cúbico transporta Na+, Cl- y agua hacia la luz ventricular, secretando LCR. Ese epitelio tiene uniones estrechas que le dan función de barrera sangre-LCR.",
    whyNot:
      "Los astrocitos fibrosos sostienen la sustancia blanca y regulan iones, pero no secretan LCR. Las células de Schwann pertenecen al SNP y mielinizan axones periféricos, mientras la microglía fagocita desechos y presenta antígenos sin producir LCR.",
    keyPoint: "LCR nace en plexos coroideos, epitelio ependimario.",
    simple:
      "El líquido que baña el cerebro se fabrica en unos pliegues especiales de los ventrículos llamados plexos coroideos.",
    why: "Entender dónde se produce y absorbe el LCR explica hidrocefalias por obstrucción o por falla de reabsorción.",
    trap: "La microglía limpia, no fabrica líquido cefalorraquídeo.",
  },
  "ner-q5": {
    mechanism:
      "Al alcanzar el umbral, se abren los canales de Na+ dependientes de voltaje del cono axónico y segmentos vecinos; el Na+ entra a favor de su gradiente electroquímico y lleva el potencial de membrana hacia valores positivos. La inactivación posterior de esos canales y la salida de K+ inician la repolarización.",
    whyNot:
      "La salida de K+ por canales dependientes de voltaje domina la repolarización y la posterior hiperpolarización, no la fase ascendente. La entrada de Cl- por GABA-A es un efecto inhibitorio postsináptico, y la salida de Ca2+ no describe el inicio axonal: el Ca2+ entra en el terminal presináptico para liberar neurotransmisor.",
    keyPoint:
      "Despolariza el potencial de acción: entra Na+ voltaje-dependiente.",
    simple:
      "La despolarización ocurre porque entra sodio y la célula se vuelve positiva por dentro.",
    why: "Sin entrada de Na+ no hay fase ascendente ni propagación del impulso nervioso.",
    trap: "K+ sale para repolarizar; Na+ entra para despolarizar.",
  },
  "ner-q6": {
    mechanism:
      "El nervio mediano y los tendones de los flexores de los dedos pasan por el canal carpiano, un espacio osteofibroso limitado por huesos del carpo y el retináculo flexor. El aumento de presión dentro del canal comprime el mediano y produce isquemia e irritación de sus fibras sensitivas y motoras tenianas.",
    whyNot:
      "El cubital se comprime con mayor frecuencia en el codo, en el túnel cubital, y da síntomas en dedo meñique y mitad cubital del anular. El radial y el musculocutáneo no atraviesan el canal carpiano, por lo que no son el nervio comprimido en este túnel.",
    keyPoint: "Túnel carpiano = nervio mediano bajo retináculo flexor.",
    simple:
      "En la muñeca, el nervio mediano pasa apretado en un túnel junto a los tendones flexores.",
    why: "Explica hormigueo en pulgar, índice y dedo medio y debilidad tenar en casos avanzados.",
    trap: "El cubital da hormigueo en el meñique, pero se comprime sobre todo en el codo.",
  },
  "ner-q7": {
    mechanism:
      "Las prolongaciones de las neuronas bipolares del epitelio olfatorio forman el nervio olfatorio y hacen sinapsis en el bulbo olfatorio, cuyas vías proyectan a corteza piriforme y estructuras límbicas sin relevo talámico previo. Audición, visión, tacto y propiocepción consciente sí hacen relevo en núcleos talámicos específicos antes de la corteza.",
    whyNot:
      "La audición releva en el cuerpo geniculado medial, la visión en el cuerpo geniculado lateral y la propiocepción consciente en el núcleo ventral posterolateral, antes de llegar a la corteza. Solo el olfato llega a la corteza por su vía primaria sin pasar por el tálamo.",
    keyPoint: "Excepción talámica: el olfato va directo a corteza límbica.",
  },
  "ner-q8": {
    mechanism:
      "El acueducto mesencefálico atraviesa el mesencéfalo y comunica el tercer ventrículo con el cuarto, en un trayecto estrecho rodeado por sustancia gris periacueductal. Por él fluye el LCR desde el diencéfalo hacia el rombencéfalo antes de salir al espacio subaracnoideo.",
    whyNot:
      "El agujero de Monro comunica cada ventrículo lateral con el tercero, no el tercero con el cuarto. Las vellosidades aracnoideas reabsorben LCR hacia los senos venosos, y los agujeros de Luschka y Magendie drenan el cuarto ventrículo al espacio subaracnoideo.",
    keyPoint: "Silvio une tercero y cuarto ventrículo por el mesencéfalo.",
  },
  "ner-q9": {
    mechanism:
      "Los somas pseudounipolares del ganglio de la raíz dorsal se disponen en la periferia rodeados por células satélite; su prolongación periférica lleva impulsos desde receptores y la central entra a la médula, sin sinapsis ganglionar intermedia. El ganglio autónomo, en cambio, contiene neuronas multipolares con sinapsis preganglionar sobre la postganglionar.",
    whyNot:
      "Describir neuronas multipolares con sinapsis abundantes corresponde al ganglio autónomo, no al sensitivo. Que los somas ocupen el centro y los axones la periferia invierte la disposición del ganglio espinal, y un tejido solo de axones sin somas no es un ganglio.",
    keyPoint: "Ganglio sensitivo: pseudounipolar, satélite y sin sinapsis.",
  },
  "ner-q10": {
    mechanism:
      "Las células de Purkinje, neuronas GABAérgicas de la capa intermedia de la corteza cerebelosa, reciben fibras trepadoras y paralelas y constituyen la única salida cortical hacia los núcleos profundos. Su acción es inhibitoria y modula la descarga de esos núcleos sobre tronco y tálamo.",
    whyNot:
      "Las células granulosas, con glutamato, son interneuronas excitadoras locales de la capa granulosa, y las de Golgi inhiben localmente sin salir de la corteza. Las neuronas piramidales pertenecen a la corteza cerebral y no forman la salida única cerebelosa.",
    keyPoint: "Purkinje: única salida cerebelosa e inhibitoria.",
  },
  "ner-q11": {
    mechanism:
      "Tras abrirse en la despolarización, las compuertas de inactivación de los canales de Na+ dependientes de voltaje se cierran y permanecen inactivadas hasta que la membrana se repolariza hacia el reposo. Sin disponibilidad de esos canales no puede generarse una nueva entrada de Na+ ni otro potencial de acción, aunque el estímulo sea intenso.",
    whyNot:
      "La salida de potasio ya ocurrió y explica en parte la repolarización, pero no es la causa del bloqueo absoluto. La bomba Na+/K+ sigue funcionando y restablece gradientes, y los canales de K+ dependientes de voltaje participan en repolarizar, no impiden por sí solos un nuevo disparo.",
    keyPoint:
      "Refractario absoluto: canales de Na+ inactivados, sin nuevo disparo.",
  },
  "ner-q12": {
    mechanism:
      "Dos EPSP originados en el mismo terminal en rápida sucesión se solapan en la neurona postsináptica antes de disiparse, sumando sus amplitudes en el cono axónico. Si la suma alcanza el umbral, se dispara un potencial de acción.",
    whyNot:
      "La sumación espacial reúne EPSP simultáneos desde distintos terminales o sitios de la membrana, no dos impulsos sucesivos del mismo terminal. La inhibición recíproca coordina agonistas y antagonistas, y la potenciación a largo plazo es un cambio duradero de eficacia sináptica, no la suma inmediata descrita.",
    keyPoint: "Temporal = mismo terminal, dos veces muy juntas.",
  },
  "ner-q13": {
    mechanism:
      "El huso neuromuscular, receptor encapsulado intrafusal en paralelo con las fibras extrafusales, detecta longitud y velocidad de estiramiento; sus aferentes Ia hacen sinapsis monosináptica con motoneuronas alfa del mismo músculo. El golpe rotuliano estira el cuádriceps y desencadena su contracción refleja.",
    whyNot:
      "El órgano tendinoso de Golgi detecta tensión en la unión miotendinosa y activa inhibición refleja, produciendo relajación, no la contracción miotática. Las terminaciones libres transmiten dolor y temperatura, y el corpúsculo de Pacini detecta vibración y presión profunda transitoria.",
    keyPoint: "Reflejo miotático: huso detecta estiramiento, Ia contrae.",
  },
  "ner-q14": {
    mechanism:
      "En el músculo liso bronquial predominan receptores beta 2 acoplados a Gs; su activación aumenta AMPc, reduce el Ca2+ intracelular disponible y relaja la fibra lisa, dilatando la luz bronquial. Por eso los agonistas beta 2 alivian el broncoespasmo.",
    whyNot:
      "Alfa 1 media vasoconstricción en músculo liso vascular y alfa 2 modula la liberación de noradrenalina presinápticamente, sin broncodilatar. Beta 1 predomina en el corazón y aumenta frecuencia y contractilidad, por lo que no es el receptor bronquial principal.",
    keyPoint: "Broncodilata beta 2: relaja músculo liso bronquial.",
  },
  "ner-q15": {
    mechanism:
      "Es una polirradiculoneuropatía autoinmune aguda postinfecciosa que desmieliniza raíces y nervios periféricos, con debilidad ascendente simétrica y arreflexia. La disociación albuminocitológica refleja proteínas altas en LCR con celularidad normal por inflamación radicular sin pleocitosis.",
    whyNot:
      "La esclerosis múltiple desmieliniza el SNC en brotes separados en tiempo y espacio y suele cursar con hiperreflexia, no con arreflexia ascendente tras diarrea. La miastenia grave fatiga con el uso de la placa motora sin alterar el LCR, y el Parkinson es un trastorno dopaminérgico crónico con rigidez y temblor, sin debilidad flácida ascendente.",
    keyPoint:
      "Sube desde piernas, sin reflejos y LCR proteico: Guillain-Barré.",
  },
  "ner-q16": {
    mechanism:
      "Los autoanticuerpos contra el receptor nicotínico postsináptico de la placa motora reducen el número de receptores funcionales y la amplitud del potencial de placa terminal. Con la actividad repetida, el margen de seguridad cae y aparece fatigabilidad, peor al final del día.",
    whyNot:
      "La degeneración de motoneuronas del asta anterior causa debilidad con atrofia y fasciculaciones, no ptosis fatigable con anticuerpos antirreceptor. La desmielinización del SNC corresponde a esclerosis múltiple, y la pérdida dopaminérgica nigral produce Parkinson, sin bloquear la unión neuromuscular.",
    keyPoint:
      "Miastenia: anticuerpos contra receptor nicotínico, fatiga vespertina.",
  },
  "h-q1_1": {
    mechanism:
      "El soma neuronal activo muestra abundante retículo endoplásmico rugoso y polirribosomas, visibles como cuerpos de Nissl basófilos, junto a un núcleo grande esférico central con eucromatina y nucléolo prominente. Esa organización sostiene la síntesis continua de enzimas, neurotransmisores y proteínas del axón y las dendritas.",
    whyNot:
      "La lipofuscina es pigmento intracelular de desgaste amarillo-pardo, no polirribosomas, y no se acompaña de núcleo pequeño excéntrico en este esquema. Los neurotúbulos son elementos del citoesqueleto axonal, las vesículas sinápticas se ubican en terminales presinápticos y ningún núcleo neuronal sano normal es multilobulado.",
    keyPoint: "Nissl = RER y polirribosomas del soma activo.",
  },
  "h-q1_2": {
    mechanism:
      "Las neuronas multipolares, con varias dendritas y un solo axón, predominan en el organismo y la mayoría de las motoras pertenecen a este tipo porque integran múltiples entradas sinápticas. Las bipolares tienen una dendrita y un axón en polos opuestos y se especializan en sentidos especiales.",
    whyNot:
      "Decir que predominan unipolares o seudounipolares confunde tipos minoritarios con el más frecuente, y ubicar bipolares en el ganglio de raíz dorsal corresponde en realidad a seudounipolares sensitivas. Las bipolares no se localizan típicamente en la corteza cerebelosa ni en el asta ventral, ni el tipo piramidal es la clasificación morfológica general más común.",
    keyPoint: "Multipolar manda; bipolar va en retina, olfato y vestíbulo.",
  },
  "h-q1_3": {
    mechanism:
      "Los microtúbulos axonales tienen polaridad con el extremo menos cerca del soma y el más hacia la terminal; la cinesina camina hacia el extremo más, llevando vesículas y orgánulos por transporte anterógrado. La dineína citoplasmática camina hacia el extremo menos, devolviendo material hacia el soma en transporte retrógrado.",
    whyNot:
      "Invertir dineína y cinesina contradice la dirección del transporte anterógrado y retrógrado. Actina con sinapsina y miosina con tubulina nombran proteínas del citoesqueleto o de regulación sináptica, pero no son los dos motores microtubulares del esquema.",
    keyPoint: "Cinesina sale al terminal; dineína regresa al soma.",
  },
  "h-q1_4": {
    mechanism:
      "Una sinapsis axoaxónica se forma entre el botón terminal de un axón y el de otro axón, y modula presinápticamente la entrada de Ca2+ y la liberación de neurotransmisor de la segunda terminal. Así puede facilitar o inhibir la transmisión sin pasar por el soma postsináptico.",
    whyNot:
      "La axosomática contacta el soma, la axodendrítica contacta una dendrita y es la más común, y la axoespinosa contacta una espina dendrítica. Ninguna de ellas describe el contacto entre dos terminaciones axonales.",
    keyPoint: "Axón sobre axón: modula liberación presináptica.",
  },
  "h-q1_5": {
    mechanism:
      "La llegada del potencial de acción despolariza el botón presináptico y abre canales de Ca2+ dependientes de voltaje; el aumento local de Ca2+ activa sinaptotagmina y el complejo SNARE, fusionando vesículas con la membrana. Esa exocitosis libera el neurotransmisor a la hendidura sináptica.",
    whyNot:
      "Na+ entra principalmente en el axón para generar y propagar el potencial de acción, no para fusionar vesículas. K+ sale durante la repolarización, y Cl- participa en corrientes inhibitorias postsinápticas, sin inducir la exocitosis presináptica.",
    keyPoint: "En la terminal, quien dispara exocitosis es el Ca2+.",
  },
  "h-q1_6": {
    mechanism:
      "La acetilcolinesterasa, anclada en la lámina basal de la hendidura, hidroliza la acetilcolina en acetato y colina para terminar la señal en milisegundos. La noradrenalina se recapta al terminal y el exceso citosólico es degradado por la monoamino oxidasa de la membrana mitocondrial externa.",
    whyNot:
      "La Na+-K+-ATPasa mantiene gradientes iónicos y una proteasa lisosomal degrada proteínas intracelulares, sin ser las enzimas sinápticas descritas. Cinesina y dineína transportan vesículas por microtúbulos, y GFAP es filamento astrocitario, no una hidrolasa de neurotransmisor.",
    keyPoint:
      "Acetilcolina se corta afuera; noradrenalina se recapta y degrada MAO.",
  },
  "h-q1_7": {
    mechanism:
      "La tinción de Nissl usa colorantes básicos que se unen al ARN ácido de los polirribosomas y del nucléolo, tiñendo la basofilia del soma. La impregnación argéntica deposita plata sobre el citoesqueleto y revela la silueta completa de células como la de Purkinje, con su árbol dendrítico plano.",
    whyNot:
      "El ácido ósmico tiñe lípidos de la mielina, no los cuerpos de Nissl, y la célula piramidal es cortical cerebral, no la célula cerebelosa de Purkinje de la imagen argéntica. H&E no define esta pareja de técnicas y el azul Luxol tiñe mielina, sin mostrar un astrocito por impregnación argéntica en este esquema.",
    keyPoint: "Nissl tiñe soma; plata revela árbol completo de Purkinje.",
  },
  "h-q1_9": {
    mechanism:
      "Los colorantes básicos de Nissl se unen al ARN de ribosomas y retículo endoplásmico rugoso del soma, resaltando cuerpos de Nissl y nucléolo, sin teñir bien las prolongaciones distales. Las sales de plata precipitan sobre membranas y citoesqueleto, mostrando en negro el árbol dendrítico completo de la célula de Purkinje.",
    whyNot:
      "La vaina de mielina se tiñe con osmio o con Luxol, no como gránulos de Nissl, y los núcleos oligodendrogliales no son la silueta argéntica descrita. Las sinapsis axoaxónicas son contactos puntuales, las fibras musculares no son células cerebelosas, y lipofuscina y capilares sinusoidales no explican ambas preparaciones.",
    keyPoint: "Nissl marca ribosomas; plata dibuja la neurona entera.",
  },
  "h-q1_10": {
    mechanism:
      "Durante el potencial de acción, las compuertas de inactivación de los canales de Na+ dependientes de voltaje se cierran y no se reabren hasta que la membrana regresa cerca del reposo. El segmento ya despolarizado queda refractario, por lo que la corriente local solo excita el segmento siguiente y la propagación avanza en una sola dirección.",
    whyNot:
      "Los cuerpos de Nissl son retículo y ribosomas del soma, sin bloquear físicamente el paso de K+. La bomba Na+/K+ nunca invierte su dirección para meter sodio al axoplasma tras un potencial, y el agotamiento vesicular es un fenómeno presináptico, no la causa del periodo refractario axonal.",
    keyPoint: "Na+ inactivado impide rebote: impulso solo hacia adelante.",
    trap: "El refractario relativo sí permite otro impulso con estímulo más intenso; el absoluto no, por más fuerte que sea.",
  },
  "h-q1_11": {
    mechanism:
      "Ambas toxinas son proteasas que cortan proteínas SNARE necesarias para fusionar vesículas, bloqueando la exocitosis. El botulismo actúa en la terminal colinérgica neuromuscular y suprime acetilcolina excitadora, mientras el tétanos llega a interneuronas medulares y suprime GABA y glicina inhibidores.",
    whyNot:
      "Ninguna destruye oligodendrocitos, bomba Na+/K+, receptores NMDA ni receptores de dopamina como mecanismo principal, y la toxina tetánica no se limita al músculo liso vascular. La diferencia flácido frente a espástico depende de suprimir excitación periférica frente a suprimir inhibición medular.",
    keyPoint: "Sin ACh periférica flácido; sin inhibición medular espástico.",
    trap: "Es el mismo corte SNARE en dos blancos opuestos: acelerador muscular frente a freno medular.",
  },
  "h-q2_1": {
    mechanism:
      "La neuroglía supera ampliamente a las neuronas, en proporción clásica de 10 a 1, y sostiene metabolismo, mielinización, homeostasis iónica y defensa del SNC y SNP. Las células gliales responden a señales químicas y a cambios del entorno, pero no generan ni propagan potenciales de acción como las neuronas.",
    whyNot:
      "Invertir la proporción a 1 a 10 colocaría más neuronas que glía, contra lo descrito. Propagar impulsos solo en la sustancia blanca o generar potenciales en nodos de Ranvier atribuye a la glía la excitabilidad neuronal, cuando en los nodos quien regenera el potencial es el axón.",
    keyPoint: "Glía abunda 10 a 1, pero no dispara potenciales.",
  },
  "h-q2_2": {
    mechanism:
      "El astrocito protoplasmático, con prolongaciones cortas gruesas y muy ramificadas, predomina en la sustancia gris, donde rodea somas, sinapsis y capilares. Junto a la piamadre, sus pies terminales forman la glía limitante superficial que sella la superficie del SNC.",
    whyNot:
      "Las incisuras de Schmidt-Lanterman son bolsillos de citoplasma dentro de la mielina de Schwann en el SNP, no una membrana meníngea. El mesaxón es el repliegue de membrana de Schwann u oligodendrocito alrededor del axón, y los plexos coroideos son pliegues ventriculares productores de LCR, no estructuras del astrocito protoplasmático.",
    keyPoint: "Protoplasmático: sustancia gris y glía limitante.",
  },
  "h-q2_3": {
    mechanism:
      "La proteína ácida fibrilar glial, GFAP, es el filamento intermedio característico de los astrocitos y aumenta su expresión tras una lesión. Los astrocitos fibrosos proliferan e hipertrofian sus procesos formando tejido cicatrizal glial, la astrogliosis, que delimita el daño en el SNC.",
    whyNot:
      "Vimentina es un filamento intermedio amplio de células mesenquimales y embrionarias, no el marcador exclusivo astrocitario, y degeneración walleriana describe la desintegración distal del axón lesionado. Neurofilamento NF-H es neuronal, cromatólisis ocurre en el soma, y desmina es muscular; mielinización es formación de vaina, no cicatriz astrocitaria.",
    keyPoint: "GFAP identifica astrocito; su cicatriz es astrogliosis.",
  },
  "h-q2_4": {
    mechanism:
      "Un oligodendrocito extiende varias prolongaciones y mieliniza segmentos de múltiples axones del SNC, sin lámina basal propia alrededor de cada fibra. La célula de Schwann del SNP mieliniza un solo segmento internodal de un axón y permanece envuelta por su lámina basal.",
    whyNot:
      "Atribuir un solo axón y lámina basal al oligodendrocito describe a la célula de Schwann, no al SNC. El oligodendrocito no es exclusivo del SNP, y el mesaxón describe el repliegue membranoso, no que el soma oligodendroglial rodee directamente cada axón como Schwann.",
    keyPoint: "Oligodendrocito: muchos axones, sin lámina basal.",
  },
  "h-q2_5": {
    mechanism:
      "Entre dos células de Schwann consecutivas queda un segmento axonal desnudo sin mielina, el nodo de Ranvier, donde se concentran canales de Na+ y se regenera el potencial. El tramo mielinizado comprendido entre dos nodos vecinos es el segmento internodal producido por una sola célula de Schwann.",
    whyNot:
      "Invertir flechas y llaves confunde el espacio nodal con el internodo mielinizado. Las incisuras de Schmidt-Lanterman son bolsillos citoplásmicos dentro de una misma vaina, el mesaxón es el repliegue inicial de membrana, y pies perivasculares y telodendros pertenecen a astrocitos y terminales axonales, no a este esquema internodal.",
    keyPoint: "Nodo desnudo regenera; internodo mielinizado aísla.",
  },
  "h-q2_6": {
    mechanism:
      "Al enrollarse la membrana de Schwann, quedan atrapados canales helicoidales de citoplasma entre las láminas concéntricas de mielina, denominados incisuras de Schmidt-Lanterman. Esos conductos permiten transportar nutrientes y proteínas desde el citoplasma externo de Schwann hasta las capas internas de la vaina.",
    whyNot:
      "Los nodos de Ranvier separan dos células de Schwann vecinas y no son citoplasma atrapado dentro de una vaina. Cuerpos de Nissl son retículo y ribosomas del soma neuronal, y tanicitos son células ependimarias especializadas del tercer ventrículo, sin formar incisuras mielínicas.",
    keyPoint: "Incisura: citoplasma atrapado dentro de la mielina.",
  },
  "h-q2_7": {
    mechanism:
      "En microscopía electrónica, la célula de Schwann enrolla su membrana plasmática muchas veces alrededor de un único axón y el núcleo queda desplazado hacia la periferia de la vaina, dentro del óvalo señalado. En el centro del perfil se observa el axón rodeado por las láminas concéntricas de mielina.",
    whyNot:
      "Un nucléolo neuronal no delimita una vaina periférica ni un capilar ocupa el centro de una fibra mielinizada. Cuerpos de Nissl pertenecen al soma, oligodendrocitos mielinizan en el SNC y un macrófago con fibra amielínica no explica el axón central rodeado de mielina compacta.",
    keyPoint: "Núcleo de Schwann periférico, axón mielinizado central.",
  },
  "h-q2_8": {
    mechanism:
      "La microglía, derivada de progenitores mieloides del sistema fagocítico mononuclear, presenta soma pequeño y prolongaciones cortas ramificadas con espinas. Es el macrófago residente del SNC, capaz de fagocitar desechos, secretar citocinas y presentar antígenos.",
    whyNot:
      "Las células ependimarias derivan del neuroepitelio y recubren ventrículos, sin ser fagocitos hematógenos. Los oligodendrocitos derivan del neuroectodermo y mielinizan el SNC, no de la cresta neural como las Schwann, y los astrocitos fibrosos son neuroectodérmicos y forman cicatrices, no células monocíticas.",
    keyPoint: "Microglía: macrófago residente de origen monocítico.",
  },
  "h-q2_9": {
    mechanism:
      "El astrocito muestra múltiples prolongaciones radiadas cuyos pies terminales perivasculares envuelven casi por completo los capilares del SNC. Esos pies inducen y mantienen uniones estrechas endoteliales, regulan agua y potasio y forman junto al endotelio la barrera hematoencefálica.",
    whyNot:
      "El oligodendrocito mieliniza axones y no envuelve capilares con mielina aislante. La microglía fagocita en el parénquima, no eritrocitos dentro de la luz capilar como función definitoria, y la célula ependimaria forma epitelio ventricular y plexos coroideos, sin bombear LCR hacia arterias.",
    keyPoint: "Pie astrocitario abraza capilar y sella la BHE.",
  },
  "h-q2_10": {
    mechanism:
      "El astrocito protoplasmático predomina en sustancia gris, con prolongaciones gruesas muy ramificadas que envuelven sinapsis y somas. El astrocito fibroso predomina en sustancia blanca, con procesos largos y rectos entre axones mielinizados, y ambos expresan GFAP como filamento intermedio.",
    whyNot:
      "Invertir gris y blanca asigna cada subtipo al territorio contrario, y vimentina, desmina o queratina no son el filamento compartido clásico astrocitario. Ninguno predomina en médula ósea ni en meninges, y los ganglios del SNP contienen satélites y Schwann, no esta pareja de astrocitos del SNC.",
    keyPoint: "Protoplasmático-gris, fibroso-blanca, ambos GFAP.",
  },
  "h-q2_11": {
    mechanism:
      "En la esclerosis múltiple se pierden oligodendrocitos y su mielina en el SNC, mientras en Guillain-Barré se ataca la mielina de Schwann en raíces y nervios periféricos. Sin mielina baja la resistencia internodal y sube la capacitancia, la corriente local se disipa y la conducción se enlentece o bloquea.",
    whyNot:
      "Ni los astrocitos fibrosos de la piamadre ni las neuronas de Purkinje o los plexos coroideos son el blanco definitorio de ambas enfermedades. La desmielinización no acelera la conducción de 120 a 240 m/s, sino que la retrasa al impedir el salto eficiente entre nodos.",
    keyPoint: "EM ataca oligodendrocito SNC; Guillain-Barré, Schwann SNP.",
    trap: "Mismo cable pelado, distinto territorio: SNC frente a SNP define EM frente a Guillain-Barré.",
  },
  "h-q2_12": {
    mechanism:
      "Astrocitos, oligodendrocitos y ependimocitos derivan del neuroectodermo del tubo neural, mientras la microglía procede de progenitores mieloides mesodérmicos del saco vitelino, relacionados con el sistema monocito-macrófago. Como macrófago residente, fagocita desechos, poda sinapsis y presenta antígenos en el SNC.",
    whyNot:
      "El astrocito protoplasmático, el ependimocito ciliado y el oligodendrocito satelital comparten origen neuroectodérmico y funciones de soporte, mielinización o revestimiento ventricular. Solo la microglía de Hortega tiene origen monocítico mesodérmico y función fagocítica residente.",
    keyPoint: "Microglía/Hortega: única glía monocítica, macrófago SNC.",
    trap: "Toda la glía suena cerebral, pero solo la microglía viene del linaje monocito-macrófago.",
  },
  "h-q3_1": {
    mechanism:
      "El color blanco macroscópico deriva de la abundancia de mielina lipídica que rodea los axones de la sustancia blanca. El neurópilo es la red densa de axones, dendritas, sinapsis y prolongaciones gliales entre somas, y los agregados de cuerpos neuronales dentro de la sustancia blanca del SNC se llaman núcleos.",
    whyNot:
      "La abundancia de somas define regiones de sustancia gris, el epéndimo recubre cavidades y los ganglios son agregados del SNP, salvo nombres clásicos como ganglios basales. Capilares fenestrados, tejido conectivo denso, fascículos, lipofuscina, lámina basal y nodos de Ranvier no explican el conjunto descrito.",
    keyPoint: "Blanca = mielina; neurópilo = red; soma agrupado = núcleo.",
  },
  "h-q3_2": {
    mechanism:
      "El conducto central medular está tapizado por células ependimarias cúbicas o cilíndricas que delimitan la luz con LCR. Las astas dorsales reciben aferencias sensitivas de la raíz posterior, mientras las ventrales albergan motoneuronas multipolares cuyos axones salen por la raíz anterior hacia el músculo.",
    whyNot:
      "Invertir dorsal motor y ventral sensitivo contradice la organización medular, y el epitelio plano simple no es el revestimiento ependimario del conducto. Endotelio fenestrado pertenece a vasos, ambas astas no son solo intercalares, y Schwann no forma astas ni piamadre medular.",
    keyPoint: "Dorsal sensitivo entra; ventral motor sale.",
  },
  "h-q3_3": {
    mechanism:
      "Las neuronas piramidales gigantes de Betz ocupan la capa piramidal interna V y emiten axones largos del haz corticoespinal hacia tronco y médula. Las células de Martinotti de la capa multiforme VI envían axones ascendentes hacia capas superficiales y participan en circuitos cortico-talamocorticales.",
    whyNot:
      "Ubicar Betz en capa molecular, granulosa externa o granulosa interna aleja a la gran neurona motora de la capa V de salida. La capa piramidal externa III contiene piramidales más pequeñas de asociación, y confundir las seis capas cerebrales con las tres cerebelosas mezcla dos cortezas distintas.",
    keyPoint: "Betz = capa V motora; Martinotti = capa VI profunda.",
  },
  "h-q3_4": {
    mechanism:
      "La corteza cerebelosa se organiza en capa plexiforme externa, capa de Purkinje intermedia y capa granulosa interna, y proyecta solo mediante axones de Purkinje hacia los núcleos dentado, emboliforme, globoso y fastigio. Esos núcleos modulan postura, tono y coordinación del movimiento fino.",
    whyNot:
      "Molecular, piramidal externa y multiforme son capas cerebrales agrupadas con núcleos basales y tálamo, no la corteza cerebelosa. Duramadre, aracnoides y piamadre son meninges, y ependimaria-coroidea-glial con núcleos anteriores y posteriores no corresponde a las tres capas ni a los cuatro núcleos profundos cerebelosos.",
    keyPoint:
      "Cerebelo: 3 capas y núcleos fastigio, globoso, emboliforme, dentado.",
  },
  "h-q3_5": {
    mechanism:
      "La aracnoides es la meninge intermedia avascular, cuya capa profunda forma trabéculas que cruzan hacia la piamadre como telaraña. Entre aracnoides y piamadre queda el espacio subaracnoideo, por donde circula el LCR y discurren vasos y nervios craneales.",
    whyNot:
      "Duramadre meníngea y perióstica son capas externas densas y vascularizadas, no la telaraña media avascular, y no contienen el espacio descrito con LCR libre. Piamadre es interna y adherida al tejido nervioso, y ni sangre venosa ni linfa ni solo colágena describen el contenido subaracnoideo.",
    keyPoint: "Aracnoides media avascular; LCR en subaracnoideo.",
  },
  "h-q3_6": {
    mechanism:
      "Los capilares continuos del SNC tienen células endoteliales unidas por uniones estrechas con claudina 5 y ocludina, componente principal que impide el paso paracelular. La lámina basal continua y los pies perivasculares astrocíticos inducen y mantienen ese sellado selectivo.",
    whyNot:
      "Capilares fenestrados, fibroblastos y Schwann describen otros territorios vasculares o periféricos, sin uniones estrechas cerebrales. Desmosomas ependimarios, tanicitos y microglía no forman el sello endotelial, y perineuro, endoneuro y epineuro son envolturas del nervio periférico, no de la BHE.",
    keyPoint: "BHE principal: unión estrecha endotelial sellada.",
  },
  "h-q3_7": {
    mechanism:
      "El epitelio cúbico coroideo, sobre capilares fenestrados, bombea Na+ hacia el ventrículo con Na+-K+-ATPasa; el agua sigue osmóticamente ese transporte y se secreta LCR. Tras circular por ventrículos y espacio subaracnoideo, el LCR se reabsorbe en vellosidades aracnoideas hacia senos venosos durales.",
    whyNot:
      "Bomba de Ca2+, canal de Cl- aislado o transporte por cinesina no generan el gradiente osmótico principal coroideo, y conducto central, astrocitos fibrosos o epineuro no son sitios de absorción final. Confundir producción coroidea con reabsorción aracnoidea invierte el circuito del LCR.",
    keyPoint: "Na+-K+ fabrica LCR; vellosidades lo drenan.",
  },
  "h-q3_9": {
    mechanism:
      "En H&E, el soma neuronal se reconoce por citoplasma amplio basófilo y núcleo grande eucromático con nucléolo evidente, reflejo de alta síntesis proteica. De la glía suele verse principalmente su núcleo pequeño redondeado u oval, porque la mayor parte de su volumen está en prolongaciones poco visibles con esta tinción.",
    whyNot:
      "Atribuir citoplasma enorme con Nissl a la glía y dejar a la neurona como un punto oscuro invierte la morfología visible. Los capilares sí tienen endotelio, y la neurona cortical sí posee núcleo en la sustancia gris, bien visible como estructura clara central.",
    keyPoint: "Neurona H&E: citoplasma y nucléolo; glía: núcleo pequeño.",
  },
  "h-q3_10": {
    mechanism:
      "El capilar del parénquima cerebral es continuo, sin fenestraciones, y sus células endoteliales están selladas por uniones estrechas de claudina 5 y ocludina. Sumadas lámina basal y pies perivasculares astrocíticos, forman la barrera hematoencefálica que limita fármacos y toxinas hidrosolubles.",
    whyNot:
      "Sinusoides y capilares fenestrados sin diafragma tienen poros amplios propios de hígado, intestino o plexos coroideos, incompatibles con un sello cerebral. Células de Kupffer, podocitos, vasos linfáticos y placas de Peyer pertenecen a otros órganos o sistemas y no sellan capilares del neurópilo.",
    keyPoint: "Capilar cerebral continuo y sellado por unión estrecha.",
  },
  "h-q3_11": {
    mechanism:
      "El plexo coroideo sigue secretando LCR aunque el flujo falle; si se obstruye el acueducto de Silvio dentro del sistema ventricular, se dilatan los ventrículos proximales en hidrocefalia no comunicante. Si el bloqueo está en la reabsorción aracnoidea, la presión sube en todo el sistema comunicante.",
    whyNot:
      "Exceso de mielina periférica, ausencia de cuerpos de Nissl o albúmina epidural no explican ni la obstrucción intraventricular ni la falla de drenaje aracnoideo. La clave es el sitio del bloqueo respecto del espacio subaracnoideo: adentro frente a reabsorción.",
    keyPoint: "No comunicante tapa adentro; comunicante tapa drenaje.",
    trap: "Comunicante no significa flujo libre normal: significa que los ventrículos aún comunican con el subaracnoideo, pero falla su reabsorción.",
  },
  "h-q3_12": {
    mechanism:
      "La sustancia gris concentra somas, dendritas, sinapsis y glía con poca mielina, por lo que en fresco se ve más oscura y en H&E destacan cuerpos basófilos. La sustancia blanca está formada por axones cubiertos de mielina lipídica, soluble en gran parte durante el procesamiento, de aspecto pálido y eosinófilo.",
    whyNot:
      "Eritrocitos extravasados o hueso esponjoso no forman esas regiones del SNC, y la sustancia blanca sí contiene oligodendrocitos y glía entre fibras. La sustancia gris existe en corteza cerebral, tronco y astas medulares, no solo en la médula lumbar.",
    keyPoint: "Gris = somas; blanca = axones mielinizados pálidos.",
    trap: "En H&E la mielina se pierde en parte y se ve pálida, aunque en fresco es blanca por sus lípidos.",
  },
  "h-q4_1": {
    mechanism:
      "El epineuro de tejido conectivo rodea todo el nervio, el perineuro forma vainas concéntricas alrededor de cada fascículo y el endoneuro laxo envuelve cada fibra nerviosa individual dentro del fascículo. Esa organización protege mecánicamente y el perineuro aporta barrera hematonerviosa con uniones estrechas.",
    whyNot:
      "Invertir los tres niveles asigna el endoneuro al nervio completo, el epineuro al fascículo y el perineuro a la fibra, contra la jerarquía anatómica. Piamadre, aracnoides y duramadre son meninges del SNC, no envolturas conjuntivas del nervio periférico.",
    keyPoint: "Epineuro todo, perineuro fascículo, endoneuro fibra.",
  },
  "h-q4_2": {
    mechanism:
      "El tetraóxido de osmio reacciona con los lípidos insaturados de la mielina y la tiñe de negro intenso, preservando lo que los solventes de H&E disuelven. En transversal forma anillos concéntricos y en longitudinal cilindros interrumpidos por nodos de Ranvier.",
    whyNot:
      "Los cuerpos de Nissl son soma neuronal y requieren colorantes básicos, los núcleos de Schwann no forman anillos mielínicos continuos, y la colágena epineural no se tiñe así como cilindros internodales. El centro claro del anillo es el axón, no la estructura osmicófila principal.",
    keyPoint: "Osmio tiñe mielina: anillos y cilindros negros.",
  },
  "h-q4_3": {
    mechanism:
      "Tras seccionar el axón, el soma entra en reacción retrógrada o cromatólisis, dispersando cuerpos de Nissl y desplazando el núcleo a la periferia para dedicarse a reparar. El segmento distal separado del soma sufre degeneración walleriana anterógrada, con fragmentación de axón y mielina.",
    whyNot:
      "Astrogliosis es cicatriz del SNC y apoptosis es muerte celular programada, sin describir soma proximal y axón distal periférico. Mielinización y exocitosis son procesos normales ajenos, y pinocitosis con necrosis coagulativa no nombran esta pareja clásica postlesión.",
    keyPoint: "Soma cromatólisis; distal Waller degenera.",
  },
  "h-q4_4": {
    mechanism:
      "Tras la degeneración distal, las células de Schwann proliferan dentro de la lámina basal conservada, forman cordones o bandas de Büngner, secretan factores tróficos y guían el cono axonal hacia el blanco. El brote avanza unos 3 a 4 mm por día y después se remieliniza.",
    whyNot:
      "Destruir músculo, transformarse en motoneuronas o formar BHE no son funciones regenerativas de Schwann. Velocidades de 10 a 15 cm por día, 0.1 mm por mes o 1 m por hora contradicen el avance lento típico del brote axonal periférico.",
    keyPoint: "Schwann guía y nutre: brote avanza 3-4 mm/día.",
  },
  "h-q4_5": {
    mechanism:
      "Después de la lesión, los muñones se retraen y sellan, y fibroblastos junto con macrófagos reclutados ocupan el área dañada del nervio periférico. Los macrófagos fagocitan restos de axón y mielina mientras los fibroblastos reparan el tejido conectivo local.",
    whyNot:
      "Astrocitos y tanicitos son glía del SNC, células ependimarias recubren cavidades y neuronas intercalares no fagocitan detritos periféricos. Células de Betz y Purkinje son grandes neuronas corticales del cerebro y cerebelo, sin papel en la limpieza del muñón periférico.",
    keyPoint: "Limpieza del muñón periférico: fibroblastos y macrófagos.",
  },
  "h-q4_6": {
    mechanism:
      "El núcleo neuronal activo es grande, esférico y central, con eucromatina dispersa y nucléolo prominente que refleja intensa transcripción y síntesis de ARN ribosómico. Esa imagen contrasta con núcleos pequeños heterocromáticos de muchas células gliales vecinas.",
    whyNot:
      "Un núcleo picnótico sin nucléolo indica condensación y muerte celular, no actividad somática normal. Bilobulación periférica y ausencia de envoltura nuclear no son rasgos típicos de una neurona sana en la micrografía de un soma.",
    keyPoint: "Soma sano: núcleo central grande con nucléolo evidente.",
  },
  "h-q4_7": {
    mechanism:
      "Los astrocitos presentan múltiples prolongaciones radiadas que contactan capilares mediante pies perivasculares y envuelven sinapsis para regular K+ y glutamato. Esa morfología estrellada, con GFAP en sus procesos, permite distinguirlos también en sustancia gris y blanca del SNC.",
    whyNot:
      "Las células ependimarias cúbicas forman epitelios ventriculares, no estrellas multipolares. Schwann en transversal forma cilindros de mielina alrededor de axones, y las neuronas bipolares tienen dos prolongaciones opuestas en sentidos especiales, sin pies perivasculares astrocitarios.",
    keyPoint: "Estrella multipolar con pies vasculares = astrocito.",
  },
  "h-q4_9": {
    mechanism:
      "El osmio tiñe de negro los lípidos de la mielina, de modo que en corte transversal cada fibra se ve como anillo oscuro concéntrico con centro claro axonal. En corte longitudinal las mismas fibras se ven como cilindros paralelos con constricciones donde aparecen los nodos de Ranvier.",
    whyNot:
      "Invertir anillos y líneas paralelas entre planos contradice la geometría tubular de la fibra. El axón central queda claro porque no es la fracción lipídica osmicófila, y el corte transversal de un nervio no muestra somas multipolares, que residen en médula o ganglios.",
    keyPoint: "Transversal anillo; longitudinal tubo con nodos.",
  },
  "h-q4_10": {
    mechanism:
      "En el SNP, Schwann y macrófagos retiran la mielina degenerada y las células de Schwann forman bandas de Büngner dentro de la lámina basal, con factores tróficos que guían el brote. En el SNC, proteínas inhibidoras de la mielina oligodendroglial como Nogo y la cicatriz astrogliosa bloquean el cono de crecimiento.",
    whyNot:
      "Las neuronas centrales sí tienen mitocondrias y ADN, los nervios periféricos sí contienen axones además de colágeno, y el LCR no disuelve el perineuro en minutos. La diferencia es el microambiente glial permisivo periférico frente al inhibitorio central.",
    keyPoint: "SNP Schwann repara; SNC Nogo y cicatriz bloquean.",
    trap: "No es que el axón central no quiera crecer: su entorno glial lo inhibe activamente.",
  },
  "h-q4_11": {
    mechanism:
      "El perineuro envuelve cada fascículo con láminas concéntricas de células perineurales epitelioides contráctiles unidas por uniones estrechas. Ese sello mantiene la presión intrafascicular y el microambiente endoneural, y constituye la barrera hematonerviosa.",
    whyNot:
      "Epineuro externo e endoneuro laxo son envolturas conjuntivas sin uniones estrechas epiteliales continuas equivalentes, y la vaina de Henle es estructura de la fibra de Schwann, no la barrera fascicular. Solo el perineuro forma el manguito sellado alrededor del fascículo.",
    keyPoint: "Perineuro sellado = barrera hematonerviosa fascicular.",
    trap: "La barrera hematonerviosa no es todo el nervio: es el manguito perineural que sella cada fascículo.",
  },
};
