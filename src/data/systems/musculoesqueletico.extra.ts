import type { SystemExtra } from "./merge";

export const musculoesqueleticoExtra: SystemExtra = {
  guide: {
    title: "Guía de estudio: sistema musculoesquelético",
    what: "El sistema musculoesquelético es el aparato de sostén, movimiento y protección del cuerpo: los huesos y las articulaciones forman el esqueleto axial (cráneo, columna, costillas y esternón) y el apendicular (cinturas y miembros), y el músculo esquelético tira de ellos a través de tendones. También es el principal depósito de calcio y fosfato del organismo y aloja la médula ósea que produce las células sanguíneas.",
    why: "Es el sistema que el paciente siente todos los días: fracturas, lumbalgia, artrosis, osteoporosis y lesiones deportivas son motivos frecuentes de consulta, y el examen físico del aparato locomotor se apoya en esta anatomía. Además, la contracción muscular, la remodelación ósea y el metabolismo del calcio se conectan con fisiología, histología y clínica en casi cualquier caso.",
    how: "El hueso se adapta a la carga: los osteoclastos reabsorben, los osteoblastos depositan matriz nueva y los osteocitos detectan el esfuerzo mecánico, mientras el calcio sérico se regula con PTH, calcitonina y vitamina D. En el músculo, el potencial de acción libera calcio del retículo sarcoplásmico, el Ca2+ se une a la troponina C y el ciclo de puentes cruzados acorta las bandas I y H sin cambiar la banda A. La articulación sinovial actúa como fulcro, el hueso como palanca y el músculo como motor que transmite la fuerza por el tendón.",
    traps:
      "No confundas la banda A (longitud constante de la miosina) con la banda I (se acorta), ni la troponina C del músculo estriado con la calmodulina del músculo liso. El osteoclasto deriva de monocitos y no de osteoblastos, y los conductos de Havers son longitudinales mientras los de Volkmann son transversales. La PTH eleva el calcio sérico y la calcitonina lo disminuye; el fibrocartílago carece de pericondrio.",
    keyRule:
      "En el sarcómero la banda A no cambia y la banda I y la zona H se acortan; el Ca2+ unido a la troponina C expone la actina y el ATP es necesario para soltar la miosina y para relajar. En el hueso, la PTH eleva el calcio sérico, la calcitonina lo baja y el osteoclasto deriva del monocito.",
    clinical:
      "La fractura del cuello femoral del anciano amenaza el riego de la cabeza femoral, y el síndrome compartimental se reconoce por dolor desproporcionado con dolor al estiramiento pasivo y exige fasciotomía urgente. La osteoporosis se confirma con DXA (T-score ≤ −2.5) ante fracturas por fragilidad, y la lumbociática por hernia discal corresponde a la raíz que atraviesa el disco.",
  },
  physiology:
    "La contracción del músculo esquelético empieza en la unión neuromuscular: el potencial de acción libera acetilcolina, se abre el receptor nicotínico y la despolarización recorre el sarcolema y los túbulos T. El receptor de dihidropiridina acoplado al de rianodina abre las compuertas del retículo sarcoplásmico y el Ca2+ citosólico se une a la troponina C, que desplaza la tropomiosina y expone los sitios de unión de la actina. En el ciclo de puentes cruzados, la hidrólisis de ATP «amartilla» la cabeza de miosina, la unión a la actina dispara el golpe de fuerza, una nueva molécula de ATP separa la cabeza y el transporte de Ca2+ de vuelta al retículo, con gasto de ATP, permite la relajación. Las fibras tipo I son lentas, oxidativas y resistentes a la fatiga; las tipo II son rápidas y glucolíticas, y cada unidad motora recluta sus fibras según el principio de tamaño (primero las pequeñas). La fatiga combina agotamiento de fosfocreatina y glucógeno, acumulación de metabolitos, fallo del acoplamiento excitación-contracción y factores centrales, por lo que depende del tipo de fibra y de la intensidad y duración del esfuerzo.\n\nEl hueso se renueva en unidades de remodelación: los osteoclastos, sincitios derivados de monocitos, acidifican y excavan fosas de resorción, y los osteoblastos, de origen mesenquimal, depositan osteoide que después mineraliza; los osteocitos, atrapados en lagunas, son mecanosensores que orientan el remodelado hacia la carga. El equilibrio depende de la relación RANK/RANKL/osteoprotegerina y de la carga mecánica: el hueso se forma donde se carga y se reabsorbe donde falta estímulo. El calcio plasmático se defiende a expensas del hueso: ante la hipocalcemia, la PTH aumenta la resorción osteoclástica de forma indirecta, incrementa la reabsorción renal de calcio, favorece la excreción de fosfato y activa la 1α-hidroxilasa renal que forma calcitriol, el cual multiplica la absorción intestinal de calcio y fosfato. La calcitonina, secretada por las células C de la tiroides cuando el calcio sube, frena a los osteoclastos y favorece su depósito, aunque su efecto fisiológico diario es modesto. La osteoporosis es el desequilibrio sostenido con pérdida de masa trabecular y cortical —por déficit estrogénico, edad, glucocorticoides o inmovilidad— y la vitamina D insuficiente agrava la mineralización y la debilidad muscular.",
  mnemonics: [
    {
      title: "Manguito rotador",
      code: "SITS",
      detail:
        "Supraespinoso, Infraespinoso, Redondo menor y Subescapular. El supraespinoso inicia la abducción; el infraespinoso y el redondo menor rotan hacia fuera; el subescapular rota hacia dentro.",
    },
    {
      title: "Estructura del plexo braquial",
      code: "«Ratas Toman Dos Cervezas Bien»",
      detail:
        "Raíces, Troncos, Divisiones, Cuerdas (fascículos) y Ramas (nervios terminales). Las raíces son los ramos anteriores de C5 a T1.",
    },
    {
      title: "Células del hueso",
      code: "B de Build · C de Chew",
      detail:
        "El osteoblasto construye (Build) matriz ósea; el osteoclasto mastica (Chew) hueso. El osteocito es un osteoblasto atrapado en su laguna.",
    },
    {
      title: "Cartílago en la osificación endocondral",
      code: "Re-Pro-Hi-Cal-Os",
      detail:
        "Zonas de la placa epifisaria: Reposo, Proliferación, Hipertrofia, Calcificación y Osificación. El cartílago calcificado se reemplaza por hueso esponjoso.",
    },
  ],
  anatomia: [
    {
      term: "Disco intervertebral y hernia del núcleo pulposo",
      essential:
        "El disco intervertebral une los cuerpos vertebrales: un anillo fibroso periférico, rico en colágeno tipo I, rodea al núcleo pulposo, un gel hidratado rico en proteoglucanos y colágeno tipo II.",
      detail:
        "El núcleo pulposo funciona como cojín hidráulico que reparte la carga y pierde agua con la edad. En la hernia posterolateral, el núcleo sale hacia el conducto raquídeo y comprime la raíz que atraviesa el nivel: el disco L4-L5 comprime L5 y el disco L5-S1 comprime S1.",
      why: "Explica la lumbociática y por qué el nivel del disco herniado no coincide con el número de la raíz afectada.",
      how: "La flexión con carga y la rotación elevan la presión intradiscal, el anillo se fisura y el núcleo migra por la zona posterolateral, donde el ligamento longitudinal posterior es más delgado.",
      trap: "La hernia no comprime la raíz del mismo número que el disco superior: en L5-S1 la raíz atrapada es S1, y en L4-L5 es L5.",
      source: "Moore 9e, cap. 2 (p. 201)",
    },
    {
      term: "Ligamentos cruzados y meniscos de la rodilla",
      essential:
        "El ligamento cruzado anterior evita el desplazamiento anterior de la tibia respecto al fémur, y el ligamento cruzado posterior evita el desplazamiento posterior. Los meniscos medial y lateral amortiguan la carga y mejoran la congruencia de la articulación.",
      detail:
        "El ligamento cruzado anterior se lesiona en giros bruscos con la rodilla fija en apoyo y se explora con la prueba del cajón anterior y la de Lachman. El menisco medial es menos móvil y se lesiona más; la tríada infeliz combina ligamento cruzado anterior, ligamento colateral medial y menisco medial.",
      why: "La rodilla es la articulación grande más lesionada y sus pruebas especiales (cajón, Lachman y McMurray) se preguntan constantemente en el examen.",
      how: "Los cruzados se tensan de forma recíproca: al flexionar la rodilla el ligamento cruzado anterior limita la traslación anterior y la rotación interna de la tibia, mientras el cruzado posterior se tensa en flexión mayor.",
      trap: "El cajón anterior explora el ligamento cruzado anterior, no el posterior; el cajón posterior (o el signo del hundimiento de la tuberosidad tibial) explora el ligamento cruzado posterior. McMurray es para los meniscos.",
      source: "Moore 9e, cap. 7 (p. 1097)",
    },
  ],
  histologia: [
    {
      term: "Fibrocartílago y cartílago elástico",
      essential:
        "El fibrocartílago no tiene pericondrio: hileras de condrocitos alternan con haces de colágeno tipo I y resisten compresión y tracción. El cartílago elástico tiene pericondrio, condrocitos abundantes y fibras elásticas en la matriz.",
      detail:
        "El fibrocartílago forma meniscos, anillo fibroso, sínfisis del pubis y discos articulares; el cartílago elástico está en el pabellón auricular, el tubo auditivo y la epiglotis. Ambos son avasculares, se nutren por difusión y tienen escasa capacidad de reparación.",
      why: "Explica por qué los meniscos y el anillo fibroso se rompen con cargas repetidas y por qué sus desgarros cicatrizan mal.",
      how: "Los condrocitos sintetizan colágeno tipo II y agrecano en el cartílago hialino; en el fibrocartílago predomina el colágeno tipo I por las fuerzas de tracción, y en el elástico abundan la elastina y la fibrilina.",
      trap: "El fibrocartílago no es un cartílago hialino «con más fibras»: carece de pericondrio, alinea sus condrocitos en hileras y se ve más acidófilo por el colágeno tipo I.",
      source: "Ross 8e, cap. 7 (p. 227)",
    },
    {
      term: "Osificación intramembranosa y endocondral",
      essential:
        "La osificación intramembranosa forma hueso directamente desde el mesénquima (bóveda craneal y mandíbula); la endocondral reemplaza un molde de cartílago hialino y forma los huesos largos, las vértebras y la base del cráneo.",
      detail:
        "En la osificación endocondral los condrocitos hipertrofian, calcifican la matriz, mueren y son invadidos por vasos y osteoblastos que establecen el centro primario; al nacer aparecen los centros secundarios en las epífisis. La placa epifisaria mantiene el crecimiento longitudinal hasta la adolescencia.",
      why: "De aquí derivan las displasias esqueléticas (la acondroplasia es un fallo de la osificación endocondral) y las fracturas de la placa de crecimiento en niños.",
      how: "Las zonas de la placa epifisaria son reposo, proliferación, hipertrofia, calcificación y osificación; el cartílago calcificado se remodela a hueso esponjoso y luego a hueso compacto.",
      trap: "La vía intramembranosa no pasa por cartílago; la clavícula es un hueso largo, pero parte de ella osifica por vía intramembranosa, una excepción clásica de examen.",
      source: "Ross 8e, cap. 8 (p. 249)",
    },
  ],
  fisiologia: [
    {
      term: "Tipos de fibras musculares y unidad motora",
      essential:
        "La unidad motora es una motoneurona alfa y todas las fibras que inerva; su tamaño varía según la precisión del movimiento (pocas fibras en músculos extraoculares, muchas en el cuádriceps).",
      detail:
        "Las fibras tipo I son lentas, oxidativas y rojas, con abundantes mitocondrias y mioglobina, resisten la fatiga y sostienen la postura; las tipo II son rápidas, glucolíticas y blancas, y se reclutan para esfuerzos breves e intensos. El reclutamiento sigue el principio de tamaño de Henneman.",
      why: "Explica por qué los músculos posturales resisten horas de trabajo, por qué los velocistas tienen predominio de fibras tipo II y por qué la mano es más precisa que el cuádriceps.",
      how: "La fuerza aumenta reclutando más unidades motoras y elevando su frecuencia de descarga; primero se activan las unidades pequeñas (tipo I) y después las grandes (tipo II).",
      trap: "«Lenta» se refiere a la velocidad de contracción (isoforma de la ATPasa de miosina), no a la fatigabilidad: las fibras tipo I son justamente las más resistentes a la fatiga.",
      source: "Guyton 12e, cap. 6",
    },
    {
      term: "Contracción del músculo liso",
      essential:
        "El músculo liso carece de sarcómeros, troponina y túbulos T: el Ca2+ entra desde el líquido extracelular por canales de la membrana y caveolas, y además se libera del retículo sarcoplásmico.",
      detail:
        "El Ca2+ se une a la calmodulina y activa la quinasa de la cadena ligera de miosina, que fosforila la miosina y permite su interacción con la actina. La relajación depende de la fosfatasa de la miosina y de la bomba de calcio que devuelve el ion al retículo o al exterior.",
      why: "Explica la contracción lenta, sostenida y económica del músculo liso visceral y vascular, y por qué los bloqueadores de canales de calcio relajan el músculo liso arteriolar.",
      how: "Un estímulo nervioso, hormonal o un estiramiento despolariza la membrana o activa segundos mensajeros; la entrada de Ca2+ inicia el ciclo de puentes cruzados sin unidades motoras ni placas motoras.",
      trap: "En el músculo liso el Ca2+ se une a calmodulina y no a troponina C, y puede haber contracción sin potencial de acción (acoplamiento farmacomecánico).",
      source: "Guyton 12e, cap. 8",
    },
  ],
  clinical: [
    "La osteoporosis posmenopáusica pierde primero hueso trabecular (vértebras, cuello femoral y radio distal) y se diagnostica con DXA cuando el T-score es ≤ −2.5 en columna lumbar, cadera total o cuello femoral; las fracturas por fragilidad son su complicación.",
    "La fractura del cuello femoral en el anciano puede lesionar las arterias circunflejas mediales y provocar necrosis avascular de la cabeza femoral y pseudoartrosis; la fractura intertrocantérea sangra más pero consolida mejor.",
    "El síndrome compartimental se reconoce por dolor intenso desproporcionado, dolor al estiramiento pasivo de los músculos y parestesias; el pulso distal puede conservarse, por lo que su presencia no descarta la necesidad de fasciotomía urgente.",
  ],
  questions: [
    {
      id: "msk-q7",
      subject: "anatomia",
      level: "repaso",
      q: "¿Qué ligamento de la rodilla se explora con la prueba del cajón anterior?",
      options: [
        "Ligamento colateral medial",
        "Ligamento cruzado anterior",
        "Ligamento cruzado posterior",
        "Ligamento colateral lateral",
      ],
      answer: 1,
      explanation:
        "El ligamento cruzado anterior frena el desplazamiento anterior de la tibia respecto al fémur; por eso su lesión produce un cajón anterior positivo. El ligamento cruzado posterior se explora con el cajón posterior y los colaterales con estrés en varo o valgo.",
      simple:
        "Cajón anterior = ligamento cruzado anterior: si la tibia se va hacia adelante como un cajón abierto, el que falla es el cruzado anterior.",
      why: "Es una de las lesiones deportivas más frecuentes y la prueba se pregunta junto con el mecanismo de giro con la rodilla fija en apoyo.",
      trap: "El cajón anterior no valora meniscos: para eso está McMurray. Y el cajón posterior explora el ligamento cruzado posterior, no el anterior.",
      source: "Moore 9e, cap. 7 (p. 1097)",
    },
    {
      id: "msk-q8",
      subject: "anatomia",
      level: "examen",
      q: "Un paciente con hernia posterolateral del disco entre L5 y S1 presenta dolor ciático. ¿Qué raíz nerviosa se comprime con mayor probabilidad?",
      options: ["L4", "L5", "S1", "S2"],
      answer: 2,
      explanation:
        "En una hernia posterolateral L5-S1, el disco comprime la raíz que desciende hacia el conducto, que es S1. En cambio, la hernia L4-L5 comprime la raíz L5.",
      simple:
        "Regla práctica: el disco L5-S1 pisa a S1 y el disco L4-L5 pisa a L5, es decir, a la raíz que atraviesa el nivel de abajo.",
      why: "La raíz comprimida explica el dermatoma y el reflejo alterado: S1 da dolor en la cara posterior del muslo y la pierna, y debilita la flexión plantar.",
      trap: "La hernia no comprime la raíz del mismo número que el disco superior: L5-S1 no atrapa L5, atrapa S1.",
      source: "Moore 9e, cap. 2 (p. 201)",
    },
    {
      id: "msk-q9",
      subject: "histologia",
      level: "repaso",
      q: "¿Qué característica distingue al fibrocartílago del cartílago hialino?",
      options: [
        "Posee pericondrio en ambas caras y matriz basófila homogénea",
        "Su matriz contiene abundantes fibras elásticas y forma la epiglotis",
        "Presenta osteones con laminillas concéntricas y conductos centrales",
        "Carece de pericondrio y muestra hileras de condrocitos entre haces de colágeno tipo I",
      ],
      answer: 3,
      explanation:
        "El fibrocartílago es un cartílago sin pericondrio, con condrocitos alineados en hileras entre haces de colágeno tipo I que le dan resistencia a la tracción y a la compresión. El cartílago elástico tiene fibras elásticas y pericondrio, y el hialino posee matriz basófila con colágeno tipo II.",
      simple:
        "Fibrocartílago = cartílago reforzado con cuerdas de colágeno tipo I y sin envoltura; ideal para meniscos, discos y sínfisis.",
      why: "Sus propiedades explican dónde se encuentra (meniscos, anillo fibroso, sínfisis del pubis) y por qué sus desgarros cicatrizan mal.",
      trap: "El fibrocartílago no es un hialino con más colágeno: carece de pericondrio y sus condrocitos están en hileras; además es más acidófilo por el colágeno tipo I.",
      source: "Ross 8e, cap. 7 (p. 227)",
    },
    {
      id: "msk-q10",
      subject: "histologia",
      level: "examen",
      q: "¿Por qué vía se forman los huesos planos de la bóveda craneal?",
      options: [
        "Osificación intramembranosa a partir de condensaciones de mesénquima",
        "Osificación endocondral a partir de un molde de cartílago hialino",
        "Osificación endocondral con centro secundario en la epífisis",
        "Aposición de cartílago elástico sobre el periostio",
      ],
      answer: 0,
      explanation:
        "Los huesos planos del cráneo, la mandíbula y parte de la clavícula se forman por osificación intramembranosa: las células mesenquimales se diferencian directamente en osteoblastos y depositan osteoide sin un molde cartilaginoso previo. Los huesos largos, las vértebras y la base del cráneo usan osificación endocondral.",
      simple:
        "Intramembranosa = hueso directo en una membrana de mesénquima; endocondral = primero se arma un modelo de cartílago y luego se reemplaza.",
      why: "Muchas malformaciones craneales, como las craneosinostosis, se explican por defectos de la osificación membranosa.",
      trap: "La bóveda craneal es intramembranosa, pero la base del cráneo es endocondral: no todo el cráneo osifica igual.",
      source: "Ross 8e, cap. 8 (p. 249)",
    },
    {
      id: "msk-q11",
      subject: "fisiologia",
      level: "repaso",
      q: "En el ciclo de puentes cruzados del músculo esquelético, ¿qué evento hace que la cabeza de miosina se separe de la actina?",
      options: [
        "La unión del Ca2+ a la troponina C",
        "La hidrólisis del ATP unido a la miosina",
        "La unión de una nueva molécula de ATP a la cabeza de miosina",
        "La reabsorción de Ca2+ hacia el retículo sarcoplásmico",
      ],
      answer: 2,
      explanation:
        "La unión de ATP a la cabeza de miosina reduce su afinidad por la actina y la separa; luego la hidrólisis del ATP amartilla la cabeza para el siguiente golpe de fuerza. El Ca2+ unido a la troponina C solo expone los sitios de unión y la reabsorción de Ca2+ permite la relajación.",
      simple:
        "El ATP tiene dos trabajos: soltar la miosina de la actina y recargar el brazo de la miosina para el siguiente tirón.",
      why: "Sin ATP no hay separación: el rigor mortis es la prueba extrema de que el ATP es necesario para relajar.",
      trap: "El calcio inicia la contracción, pero no separa la miosina: eso lo hace el ATP. La hidrólisis del ATP sirve para amartillar, no para soltar.",
      source: "Guyton 12e, cap. 6",
    },
    {
      id: "msk-q12",
      subject: "fisiologia",
      level: "examen",
      q: "¿Qué conjunto de características corresponde a las fibras musculares esqueléticas de tipo I?",
      options: [
        "Diámetro grande, pocas mitocondrias y fatiga rápida",
        "Abundantes mitocondrias y mioglobina, con resistencia a la fatiga",
        "Metabolismo glucolítico predominante y alta actividad ATPasa",
        "Reclutamiento exclusivo en esfuerzos explosivos y máximos",
      ],
      answer: 1,
      explanation:
        "Las fibras tipo I (lentas, oxidativas, rojas) tienen muchas mitocondrias y mioglobina, contracción más lenta y gran resistencia a la fatiga; sostienen la postura. Las tipo II (rápidas, glucolíticas, blancas) generan fuerza rápida pero se fatigan antes.",
      simple:
        "Tipo I = maratonista roja y resistente; tipo II = velocista blanca y potente, pero se agota pronto.",
      why: "Explica la composición de los músculos posturales y el rendimiento deportivo, y orienta el entrenamiento.",
      trap: "«Lentas» alude a la velocidad de contracción (isoforma de ATPasa), no a que se fatiguen rápido: las tipo I son las más resistentes a la fatiga.",
      source: "Guyton 12e, cap. 6",
    },
    {
      id: "msk-q13",
      subject: "fisiologia",
      level: "examen",
      q: "¿Cuál es el efecto neto de la hormona paratiroidea (PTH) sobre el calcio plasmático y cómo lo logra?",
      options: [
        "Lo disminuye, inhibiendo a los osteoclastos y aumentando la excreción renal de calcio",
        "Lo disminuye, estimulando la secreción de calcitonina tiroidea",
        "No lo modifica, porque solo regula el fosfato",
        "Lo aumenta, al favorecer la resorción ósea indirecta, la reabsorción renal de calcio y la activación de la vitamina D",
      ],
      answer: 3,
      explanation:
        "Ante la hipocalcemia, la PTH estimula la resorción ósea de forma indirecta (vía osteoblastos y RANKL), aumenta la reabsorción de calcio en el túbulo renal y activa la 1α-hidroxilasa que produce calcitriol, el cual eleva la absorción intestinal de calcio. Su efecto neto es subir el calcio y bajar el fosfato sérico.",
      simple:
        "PTH = saca calcio a la sangre: lo libera del hueso, lo retiene en el riñón y enciende la vitamina D para absorberlo del intestino.",
      why: "Es la respuesta principal a la hipocalcemia y el blanco de tratamientos en hiperparatiroidismo y enfermedad renal crónica.",
      trap: "La PTH no actúa directamente sobre el osteoclasto: lo hace a través del osteoblasto y de la vía RANKL. La calcitonina es la que baja el calcio, no la PTH.",
      source: "Ross 8e, cap. 8 (p. 249)",
    },
    {
      id: "msk-q14",
      subject: "clinica",
      level: "clinico",
      q: "Una mujer de 72 años sufre una caída en su casa y presenta acortamiento y rotación externa del miembro inferior derecho; la radiografía muestra una fractura del cuello femoral. ¿Cuál es la complicación más temida de esta lesión?",
      options: [
        "Necrosis avascular de la cabeza femoral por lesión de las arterias circunflejas mediales",
        "Parálisis del nervio ciático por tracción",
        "Síndrome de los escalenos",
        "Luxación posterior de la cadera por espasmo muscular",
      ],
      answer: 0,
      explanation:
        "La mayor parte del riego de la cabeza femoral llega por las arterias circunflejas mediales, que ascienden por el cuello; su desgarro en la fractura de cuello femoral favorece la necrosis avascular y la pseudoartrosis. La fractura intertrocantérea afecta hueso esponjoso bien vascularizado y suele consolidar mejor, aunque sangra más.",
      simple:
        "El cuello femoral es un cuello de botella para las arterias que suben a la cabeza: si se rompe, la cabeza se queda sin riego.",
      why: "La decisión entre osteosíntesis y prótesis en el anciano depende de este riesgo vascular.",
      trap: "La fractura intertrocantérea y la del cuello femoral no son equivalentes: la del cuello tiene alto riesgo de necrosis avascular; la intertrocantérea, de hemorragia.",
      source: "Moore 9e, cap. 7 (p. 1097)",
    },
    {
      id: "msk-q15",
      subject: "clinica",
      level: "clinico",
      q: "Un joven con fractura de la diáfisis tibial refiere dolor intensísimo que no cede con analgesia; el dolor empeora al estirar pasivamente los dedos y hay parestesias en el dorso del pie. El pulso pedio es palpable. ¿Cuál es la conducta más adecuada?",
      options: [
        "Observar, ya que el pulso distal está conservado",
        "Fasciotomía urgente de los compartimentos de la pierna",
        "Elevar el miembro por encima del corazón y aplicar frío",
        "Inmovilizar y repetir la valoración en 24 horas",
      ],
      answer: 1,
      explanation:
        "El cuadro es un síndrome compartimental: la presión dentro de una fascia cerrada supera la presión de perfusión y provoca isquemia muscular y nerviosa. El pulso distal puede conservarse porque la presión arterial sigue superando la presión del compartimento, de modo que su presencia no descarta el diagnóstico; el tratamiento es la fasciotomía urgente.",
      simple:
        "Si el compartimento se comporta como una lata cerrada que se llena, el pulso aún puede llegar, pero el músculo se asfixia: hay que abrir la lata de inmediato.",
      why: "Retrasar la fasciotomía lleva a necrosis muscular, contractura isquémica permanente y déficit nervioso.",
      trap: "Esperar la ausencia de pulso es un error: el pulso distal suele permanecer y su ausencia es un signo tardío; el dolor al estiramiento pasivo es más precoz.",
      source: "Moore 9e, cap. 7 (p. 1097)",
    },
    {
      id: "msk-q16",
      subject: "clinica",
      level: "clinico",
      q: "Una mujer de 65 años, menopáusica y sin fracturas previas, acude por lumbalgia crónica. La densitometría ósea (DXA) informa un T-score de −2.8 en la columna lumbar y de −2.4 en el cuello femoral. ¿Qué diagnóstico y qué mecanismo farmacológico son correctos?",
      options: [
        "Osteopenia; los bifosfonatos estimulan a los osteoblastos",
        "Osteomalacia; la vitamina D activa inhibe a los osteoclastos",
        "Osteoporosis; los bifosfonatos inhiben a los osteoclastos y reducen la resorción ósea",
        "Osteoporosis; el calcio y la vitamina D estimulan directamente a los osteoclastos",
      ],
      answer: 2,
      explanation:
        "La osteoporosis se define por un T-score ≤ −2.5 en columna lumbar, cadera total o cuello femoral, o por una fractura por fragilidad independientemente del valor. Los bifosfonatos se unen a la hidroxiapatita y son captados por los osteoclastos, donde inducen su apoptosis e inhiben la resorción.",
      simple:
        "T-score de −2.8 = osteoporosis. Los bifosfonatos envenenan al que come hueso: frenan al osteoclasto y dejan que el osteoblasto gane terreno.",
      why: "Es una causa frecuente de fractura de cadera y vertebral en adultos mayores, y su tratamiento reduce la mortalidad.",
      trap: "Basta un T-score ≤ −2.5 en columna lumbar, cadera total o cuello femoral para diagnosticar osteoporosis; no se necesita que todos los sitios estén por debajo. La osteopenia es un T-score entre −1 y −2.5.",
      source: "Ross 8e, cap. 8 (p. 249)",
    },
  ],
  flashcards: [
    {
      id: "msk-f7",
      subject: "anatomia",
      front:
        "¿Qué ligamento valora el cajón anterior y cuál el cajón posterior de la rodilla?",
      back: "El cajón anterior valora el ligamento cruzado anterior (LCA); el cajón posterior, el ligamento cruzado posterior (LCP).",
      detail:
        "El LCA se lesiona en giros con la rodilla fija en apoyo. Los meniscos se exploran con McMurray; la tríada infeliz combina LCA, ligamento colateral medial y menisco medial.",
      source: "Moore 9e, cap. 7 (p. 1097)",
    },
    {
      id: "msk-f8",
      subject: "fisiologia",
      front: "Fibras musculares esqueléticas: tipo I frente a tipo II",
      back: "Tipo I: rojas, lentas y oxidativas, abundantes mitocondrias y mioglobina, resistentes a la fatiga (postura). Tipo II: blancas, rápidas y glucolíticas, se fatigan antes.",
      detail:
        "La unidad motora es una motoneurona alfa y las fibras que inerva. El reclutamiento sigue el principio de tamaño de Henneman: primero las unidades pequeñas (tipo I).",
      source: "Guyton 12e, cap. 6",
    },
    {
      id: "msk-f9",
      subject: "fisiologia",
      front: "Hormonas que regulan el calcio sérico: PTH y calcitonina",
      back: "La PTH sube el calcio: resorción ósea indirecta (vía RANKL), reabsorción renal de calcio y activación de la vitamina D. La calcitonina lo baja inhibiendo a los osteoclastos.",
      detail:
        "La PTH se secreta ante la hipocalcemia y aumenta la excreción renal de fosfato. El calcitriol (vitamina D activa) multiplica la absorción intestinal de calcio y fosfato.",
      source: "Ross 8e, cap. 8 (p. 249)",
    },
    {
      id: "msk-f10",
      subject: "histologia",
      front: "Osificación intramembranosa frente a endocondral",
      back: "Intramembranosa: hueso directo desde el mesénquima (bóveda craneal, mandíbula). Endocondral: se reemplaza un molde de cartílago hialino (huesos largos, vértebras, base del cráneo).",
      detail:
        "En la endocondral, el cartílago calcificado es invadido por vasos y osteoblastos; la placa epifisaria crece en longitud hasta la adolescencia. La clavícula tiene una porción intramembranosa.",
      source: "Ross 8e, cap. 8 (p. 249)",
    },
    {
      id: "msk-f11",
      subject: "fisiologia",
      front:
        "Músculo liso: ¿a qué proteína se une el calcio y qué carece respecto al estriado?",
      back: "El Ca2+ se une a la calmodulina, que activa la quinasa de la cadena ligera de miosina y permite la contracción. Carece de sarcómeros, troponina y túbulos T.",
      detail:
        "El Ca2+ entra por canales de la membrana y caveolas, y también sale del retículo sarcoplásmico. La relajación depende de la fosfatasa de la miosina y de la bomba de calcio.",
      source: "Guyton 12e, cap. 8",
    },
    {
      id: "msk-f12",
      subject: "clinica",
      front: "Osteoporosis: hallazgo en la DXA y criterio diagnóstico",
      back: "T-score ≤ −2.5 en columna lumbar, cadera total o cuello femoral; una fractura por fragilidad también diagnostica osteoporosis.",
      detail:
        "Se pierde primero hueso trabecular (vértebras, cuello femoral, radio distal). Los bifosfonatos inhiben a los osteoclastos e inducen su apoptosis.",
      source: "Ross 8e, cap. 8 (p. 249)",
    },
  ],
};
