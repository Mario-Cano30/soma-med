import type { SystemExtra } from "./merge";

export const digestivoExtra: SystemExtra = {
  guide: {
    title: "Guía de estudio: sistema digestivo",
    what: "El sistema digestivo es un tubo muscular de unos nueve metros, desde la boca hasta el ano, más tres glándulas anexas: hígado, páncreas y vesícula biliar. Cada segmento repite cuatro capas (mucosa, submucosa, muscular externa y serosa o adventicia) con adaptaciones propias: epitelio escamoso protector en boca y esófago, glándulas ácidas en el estómago, vellosidades absortivas en el intestino delgado y epitelio cilíndrico con abundantes células caliciformes en el colon. La función global es mecánica (masticar, mezclar, propulsar), química (ácido, enzimas, bilis) y absortiva (agua, electrolitos y nutrimentos).",
    why: "Casi toda la patología digestiva se explica por la ruptura de una barrera, un defecto de motilidad o una falla de absorción: reflujo, úlcera, diarrea, ictericia, pancreatitis y cirrosis son variaciones de esos tres temas. Además, el tubo digestivo es la puerta de entrada de fármacos, toxinas y patógenos, y su estudio conecta anatomía, histología, fisiología y clínica en un solo recorrido.",
    how: "El estudio se ordena por recorrido: boca y esófago (transporte), estómago (ácido, mezcla y vaciamiento), intestino delgado (digestión y absorción), colon (agua y microbiota) y glándulas anexas (bilis, enzimas y metabolismo). En histología, identifica primero el epitelio y después las capas; en fisiología, sigue el estímulo (hormona, nervio o alimento) hasta su efecto secretor o motor; en clínica, traduce cada síntoma al segmento que lo produce.",
    traps:
      "Confundir el plexo de Meissner (submucoso, secreción y flujo) con el de Auerbach (mientérico, motilidad); creer que la gastrina actúa de forma directa sobre la célula parietal, cuando lo hace sobre todo a través de histamina; y atribuir a la bilis una función enzimática, cuando solo emulsiona. Otra trampa clásica es olvidar que el yeyuno es el principal sitio de absorción y que la vitamina B12 se absorbe en el íleon terminal, no en el estómago.",
    keyRule:
      "El intestino delgado absorbe, el colon concentra y el hígado procesa: todo lo absorbido llega primero a la vena porta, excepto los quilomicrones, que salen por los vasos linfáticos.",
    clinical:
      "La úlcera duodenal por Helicobacter pylori, la pancreatitis aguda por cálculos o alcohol y la cirrosis con hipertensión portal son los escenarios que más se repiten en examen. La ictericia se clasifica en prehepática, hepática y poshepática según dónde falle el metabolismo de la bilirrubina.",
  },
  physiology:
    "El tubo digestivo tiene su propio cerebro: el sistema nervioso entérico, con el plexo mientérico de Auerbach para la motilidad y el submucoso de Meissner para la secreción y el flujo sanguíneo, modulado por el vago y el simpático. Las células intersticiales de Cajal generan el ritmo eléctrico basal que fija la frecuencia de las contracciones; el peristaltismo empuja el contenido con un reflejo que contrae detrás y relaja delante, la segmentación mezcla sin avanzar y los esfínteres (esofágico inferior, pilórico, ileocecal y anal) abren solo en el momento adecuado. En ayuno, el complejo motor migratorio recorre el tubo cada 90 a 120 minutos para barrer restos y bacterias, y se interrumpe con la primera comida. La célula parietal secreta ácido con su bomba H+/K+ ATPasa bajo el triple estímulo de histamina, gastrina y acetilcolina, mientras la célula principal libera pepsinógeno, la célula G del antro produce gastrina y la célula D libera somatostatina como freno. Helicobacter pylori se refugia en el moco, neutraliza el ácido con ureasa y mantiene una inflamación crónica que puede llevar a úlcera y, a largo plazo, a cáncer gástrico.\n\nLas enzimas pancreáticas (amilasa, lipasa, tripsina y quimotripsina) actúan en el duodeno a pH casi neutro, y la enterocinasa del borde en cepillo activa al tripsinógeno en una cascada que enciende a las demás proenzimas. Las sales biliares emulsionan la grasa y forman micelas que acercan los lípidos al enterocito; los carbohidratos se absorben como monosacáridos por SGLT1 y GLUT, y las proteínas como aminoácidos y dipéptidos por transportadores que dependen del sodio. Dentro del enterocito los lípidos se reesterifican en quilomicrones que salen por los vasos linfáticos, mientras la glucosa y los aminoácidos pasan a la vena porta y llegan primero al hígado. El hígado conjuga la bilirrubina para excretarla en la bilis, almacena glucógeno, sintetiza albúmina y factores de coagulación, y transforma el amoníaco en urea. El ciclo enterohepático recicla las sales biliares de seis a diez veces al día: el íleon terminal las recupera y la vena porta las devuelve al hígado, de modo que el pool se conserva aunque la síntesis diaria sea pequeña.",
  mnemonics: [
    {
      title: "Capas del tubo digestivo",
      code: "M-S-M-S · «Mi Serpiente Muerde Sano»",
      detail:
        "Mucosa, Submucosa, Muscular externa y Serosa o adventicia, de dentro hacia fuera. En la submucosa vive Meissner y entre las capas musculares, Auerbach.",
    },
    {
      title: "Células de la glándula gástrica",
      code: "P-P-M-G-D",
      detail:
        "Parietales (ácido y factor intrínseco), Principales (pepsinógeno), Mucosas del cuello (moco), G (gastrina) y D (somatostatina).",
    },
    {
      title: "Enzimas pancreáticas",
      code: "A-L-T-Q",
      detail:
        "Amilasa para carbohidratos, Lipasa para grasas, Tripsina y Quimotripsina para proteínas. La tripsina activa a las demás proenzimas.",
    },
    {
      title: "Segmentos del intestino",
      code: "D-Y-I · C-A-T-D-S-R",
      detail:
        "Delgado: Duodeno, Yeyuno e Íleon. Grueso: Ciego, Ascendente, Transverso, Descendente, Sigmoides y Recto. El apéndice cuelga del ciego.",
    },
  ],
  anatomia: [
    {
      term: "Irrigación del tubo digestivo: los tres territorios",
      essential:
        "El tubo digestivo se irriga por tres troncos que salen de la aorta abdominal: el tronco celíaco para el estómago, el duodeno proximal, el hígado, la vesícula, el bazo y el páncreas; la mesentérica superior desde el duodeno distal hasta el colon transverso; y la mesentérica inferior para el colon descendente, el sigmoides y el recto superior.",
      detail:
        "Las arcadas y los vasos rectos permiten anastomosis, pero los territorios se comunican mal en el ángulo esplénico, punto clásico de isquemia. El duodeno tiene doble irrigación (celíaca y mesentérica superior), por eso tolera mejor la isquemia que el resto del intestino delgado.",
      why: "Explica por qué una embolia de la mesentérica superior produce necrosis desde el yeyuno hasta el colon transverso, mientras el duodeno y el recto suelen conservarse.",
      how: "La aorta da el tronco celíaco a la altura de T12, la mesentérica superior a la altura de L1 y la mesentérica inferior a la altura de L3; cada una emite ramas que forman arcos a lo largo del mesenterio.",
      trap: "La mesentérica superior no irriga el colon descendente ni el sigmoides: eso corresponde a la mesentérica inferior. Además, el recto recibe aporte de la mesentérica inferior y de la iliaca interna.",
      source: "Moore 9e, cap. 5 (p. 707)",
    },
    {
      term: "Páncreas: cabeza, cuerpo y cola",
      essential:
        "El páncreas es retroperitoneal salvo la cola, que es intraperitoneal y se apoya en el hilio esplénico. La cabeza se aloja en el marco duodenal, el cuerpo cruza la línea media sobre la aorta y la cola llega al bazo.",
      detail:
        "El conducto pancreático principal (de Wirsung) recorre toda la glándula y desemboca en la papila duodenal mayor junto con el colédoco; el conducto accesorio (de Santorini) drena la porción superior de la cabeza en la papila menor. La porción uncinada cuelga de la cabeza por detrás de los vasos mesentéricos superiores.",
      why: "Un tumor en la cabeza obstruye el colédoco y produce ictericia indolora con vesícula palpable (signo de Courvoisier), mientras un tumor en el cuerpo o la cola suele crecer silencioso hasta dar dolor dorsal.",
      how: "El páncreas se desarrolla de dos yemas endodérmicas que rotan y se fusionan; la migración anómala del conducto ventral produce el páncreas divisum, causa de pancreatitis recurrente.",
      trap: "La cola es la única porción intraperitoneal: por eso un tumor de cola puede sembrar el peritoneo, mientras la cabeza permanece fija al retroperitoneo. No confundas la papila mayor (Wirsung con colédoco) con la menor (Santorini).",
      source: "Moore 9e, cap. 5 (p. 707)",
    },
  ],
  histologia: [
    {
      term: "Esófago: epitelio de protección y transición",
      essential:
        "El esófago está revestido por epitelio escamoso estratificado no queratinizado, adaptado al paso del bolo y no a la absorción. Su submucosa contiene glándulas esofágicas propias mucosas y su muscular cambia de estriada a lisa en sentido descendente.",
      detail:
        "El tercio superior tiene músculo estriado, el medio mezcla estriado y liso, y el inferior es liso. La capa externa es adventicia en casi toda su longitud, sin serosa, y la unión gastroesofágica cambia bruscamente a epitelio cilíndrico mucosecretor.",
      why: "El reflujo crónico transforma el epitelio distal en cilíndrico con células caliciformes (esófago de Barrett), lesión premaligna de adenocarcinoma.",
      how: "La mucosa forma pliegues longitudinales que se distienden con el bolo; las glándulas esofágicas propias lubrican la luz y las cardiales neutralizan el ácido que refluye.",
      trap: "El esófago normal no es queratinizado (a diferencia de la piel) y no tiene serosa; por eso los tumores se diseminan con facilidad al mediastino.",
      source: "Ross 8e, cap. 16 (p. 583)",
    },
    {
      term: "Lobulillo hepático: hepatocitos, sinusoides y bilis",
      essential:
        "El lobulillo hepático clásico es un hexágono con una vena central en el centro y espacios porta en los vértices, formado por placas de hepatocitos separadas por sinusoides. El hepatocito es poligonal, con retículo rugoso abundante, mitocondrias numerosas, peroxisomas y depósitos de glucógeno.",
      detail:
        "La sangre entra por la vena porta y la arteria hepática hacia los sinusoides y drena hacia la vena central; la bilis circula en sentido opuesto, por los canalículos biliares, hacia los conductillos del espacio porta. Los sinusoides están revestidos por células endoteliales fenestradas y células de Kupffer, y el espacio de Disse separa el endotelio del hepatocito.",
      why: "El daño centrolobulillar por isquemia o toxinas (acetaminofén) y la colestasis se explican por esa doble dirección de flujo.",
      how: "El acino de Rappaport, dividido en zonas 1 a 3, describe la vulnerabilidad: la zona 1 recibe más oxígeno y la zona 3, la más distal, sufre primero la hipoxia.",
      trap: "La bilis no va hacia la vena central: va del hepatocito a los canalículos y de ahí al espacio porta. La sangre sí va de la periferia al centro del lobulillo.",
      source: "Ross 8e, cap. 18 (p. 683)",
    },
  ],
  fisiologia: [
    {
      term: "Vaciamiento gástrico y reflejo enterogástrico",
      essential:
        "El estómago vacía su contenido por la diferencia de presión entre el antro y el duodeno, con el píloro como esfínter. Los líquidos salen en minutos; los sólidos deben triturarse a partículas menores de 2 mm.",
      detail:
        "La distensión gástrica, la gastrina y el volumen aceleran el vaciamiento; la grasa, el ácido, la hipertonicidad y la distensión duodenal lo frenan por el reflejo enterogástrico, mediado por colecistoquinina, secretina, GIP y péptido YY. La retropulsión del antro devuelve las partículas grandes para triturarlas de nuevo.",
      why: "Explica el dumping tras cirugía gástrica (vaciamiento rápido de líquidos hiperosmolares) y la gastroparesia en la neuropatía diabética.",
      how: "El marcapasos gástrico, en la curvatura mayor, genera ondas lentas de tres por minuto; el vago y la gastrina aumentan la fuerza antral y la apertura pilórica.",
      trap: "El freno más potente del vaciamiento es la grasa duodenal, no la acidez gástrica. La acidez frena, pero la grasa y la hipertonicidad lo hacen más.",
      source: "Guyton 12e, cap. 62",
    },
    {
      term: "Ciclo enterohepático de las sales biliares",
      essential:
        "El hígado sintetiza sales biliares a partir del colesterol y las secreta en la bilis; el íleon terminal reabsorbe cerca del 95 por ciento y la vena porta las devuelve al hígado. El pool se recicla de seis a diez veces al día.",
      detail:
        "La bilirrubina no conjugada viaja unida a la albúmina, el hepatocito la conjuga con glucurónido y la excreta en la bilis; en el colon las bacterias la convierten en urobilinógeno, que se oxida a estercobilina (color de las heces) o se reabsorbe y se excreta por la orina. La conjugación hace la bilirrubina hidrosoluble y le permite salir por la bilis y por el riñón.",
      why: "La resección del íleon o la ileítis de Crohn producen malabsorción de sales biliares, diarrea colerética y mayor riesgo de cálculos de colesterol.",
      how: "Un transportador ileal dependiente de sodio capta las sales; la circulación portal las lleva al hepatocito, donde la célula las internaliza y las vuelve a secretar hacia el canalículo.",
      trap: "La bilirrubina indirecta no es hidrosoluble y no aparece en la orina; la directa o conjugada sí. La colestasis eleva ambas, pero solo la conjugada tiñe la orina.",
      source: "Guyton 12e, cap. 64",
    },
  ],
  clinical: [
    "La pancreatitis aguda se sospecha con dolor epigástrico en cinturón que irradia a la espalda, náusea y lipasa mayor de tres veces el límite superior; las causas más frecuentes son cálculos biliares y alcohol.",
    "La cirrosis con hipertensión portal produce varices esofágicas, ascitis, esplenomegalia y encefalopatía; la albúmina baja y el tiempo de protrombina prolongado reflejan la falla de síntesis hepática.",
    "La enfermedad celíaca da diarrea crónica, distensión, pérdida de peso y anemia ferropénica; la biopsia duodenal muestra atrofia de vellosidades e hiperplasia de criptas, y el tamizaje se hace con antitransglutaminasa IgA.",
  ],
  questions: [
    {
      id: "dig-q7",
      subject: "anatomia",
      level: "repaso",
      q: "¿Qué arteria irriga el yeyuno, el íleon y el colon transverso?",
      options: [
        "Tronco celíaco",
        "Arteria mesentérica superior",
        "Arteria mesentérica inferior",
        "Arteria iliaca interna",
      ],
      answer: 1,
      explanation:
        "La mesentérica superior nace de la aorta a la altura de L1 y riega desde el duodeno distal hasta los dos tercios proximales del colon transverso, incluidos yeyuno e íleon. El tronco celíaco se encarga del estómago, duodeno proximal, hígado y bazo, y la mesentérica inferior del colon descendente, sigmoides y recto superior.",
      simple:
        "Tres tuberías: celíaco arriba, mesentérica superior en medio y mesentérica inferior abajo.",
      why: "Reconocer el territorio ayuda a localizar una isquemia y a planear una resección.",
      trap: "El colon transverso tiene irrigación mixta: su mitad derecha es de la mesentérica superior y la izquierda de la inferior.",
      source: "Moore 9e, cap. 5 (p. 707)",
    },
    {
      id: "dig-q8",
      subject: "anatomia",
      level: "examen",
      q: "¿Cuál porción del páncreas es intraperitoneal y se relaciona con el hilio del bazo?",
      options: ["Cabeza", "Proceso uncinado", "Cuerpo", "Cola"],
      answer: 3,
      explanation:
        "La cola es la única porción intraperitoneal del páncreas; se extiende hacia el hilio esplénico junto a los vasos esplénicos. La cabeza y el proceso uncinado son retroperitoneales y el cuerpo cruza la aorta.",
      simple:
        "La cola es la punta libre que toca el bazo; el resto está pegado a la pared posterior.",
      why: "Un tumor de cola puede diseminarse por el peritoneo y suele diagnosticarse tarde por dolor dorsal.",
      trap: "La cabeza no es intraperitoneal: está fija en el marco duodenal, aunque parezca móvil en la cirugía.",
      source: "Moore 9e, cap. 5 (p. 707)",
    },
    {
      id: "dig-q9",
      subject: "histologia",
      level: "repaso",
      q: "¿Qué epitelio reviste normalmente el esófago?",
      options: [
        "Escamoso estratificado no queratinizado",
        "Cilíndrico simple con microvellosidades",
        "Escamoso estratificado queratinizado",
        "Cilíndrico pseudoestratificado ciliado",
      ],
      answer: 0,
      explanation:
        "El esófago tiene epitelio escamoso estratificado no queratinizado, resistente a la fricción pero sin capa de queratina; en la unión gastroesofágica cambia a cilíndrico mucosecretor. El queratinizado es propio de la piel y el cilíndrico con microvellosidades, del intestino.",
      simple:
        "Esófago: muchas capas, sin queratina, para aguantar el paso de la comida.",
      why: "El reflujo crónico puede cambiar ese epitelio a cilíndrico con caliciformes (Barrett), precursor de adenocarcinoma.",
      trap: "No es queratinizado: la queratina es de la epidermis. Y no tiene serosa en casi toda su longitud.",
      source: "Ross 8e, cap. 16 (p. 583)",
    },
    {
      id: "dig-q10",
      subject: "histologia",
      level: "examen",
      q: "En el lobulillo hepático clásico, ¿hacia dónde fluye la bilis?",
      options: [
        "De la vena central hacia los espacios porta",
        "De los espacios porta hacia la vena central",
        "En el mismo sentido que la sangre sinusoidal",
        "Solo por el espacio de Disse",
      ],
      answer: 0,
      explanation:
        "La bilis sale del hepatocito hacia los canalículos y avanza en sentido opuesto a la sangre: de la zona centrolobulillar hacia los conductillos del espacio porta. La sangre, en cambio, entra por la porta y la arteria hepática y drena hacia la vena central.",
      simple:
        "Sangre entra por las esquinas y sale por el centro; bilis nace en el centro y sale por las esquinas.",
      why: "Explica por qué la colestasis y la necrosis centrolobulillar tienen patrones distintos.",
      trap: "No confundas el espacio de Disse (entre endotelio y hepatocito, donde pasa la linfa) con los canalículos biliares.",
      source: "Ross 8e, cap. 18 (p. 683)",
    },
    {
      id: "dig-q11",
      subject: "fisiologia",
      level: "examen",
      q: "¿Cuál es el freno más potente del vaciamiento gástrico?",
      options: [
        "La distensión del antro",
        "La gastrina circulante",
        "La presencia de grasa en el duodeno",
        "Un pH ácido en el cuerpo gástrico",
      ],
      answer: 2,
      explanation:
        "La grasa que llega al duodeno desencadena el reflejo enterogástrico y la liberación de colecistoquinina, que relaja el antro y contrae el píloro. La distensión gástrica y la gastrina, en cambio, aceleran el vaciamiento.",
      simple:
        "La grasa es el semáforo rojo del estómago: avisa que viene lo pesado y frena el paso.",
      why: "Explica por qué una comida grasosa se queda más tiempo en el estómago y por qué el dumping ocurre con líquidos dulces.",
      trap: "El ácido también frena, pero la grasa y la hipertonicidad duodenal son frenos más potentes.",
      source: "Guyton 12e, cap. 62",
    },
    {
      id: "dig-q12",
      subject: "fisiologia",
      level: "examen",
      q: "¿Dónde se reabsorbe la mayor parte de las sales biliares?",
      options: ["Duodeno", "Yeyuno", "Íleon terminal", "Colon ascendente"],
      answer: 2,
      explanation:
        "El íleon terminal reabsorbe cerca del 95 por ciento de las sales biliares mediante un transportador dependiente de sodio; la vena porta las devuelve al hígado. Por eso la resección ileal o la ileítis de Crohn causan diarrea colerética y malabsorción de grasas.",
      simple: "El íleon terminal es la aduana que recicla la bilis.",
      why: "Sin reciclaje se pierde el pool biliar y aparecen esteatorrea y cálculos de colesterol.",
      trap: "El colon reabsorbe agua y electrolitos, no sales biliares; las que llegan ahí se pierden en las heces.",
      source: "Guyton 12e, cap. 64",
    },
    {
      id: "dig-q13",
      subject: "fisiologia",
      level: "repaso",
      q: "¿Qué células generan el ritmo eléctrico basal del tubo digestivo?",
      options: [
        "Células parietales",
        "Células intersticiales de Cajal",
        "Células de Paneth",
        "Células M",
      ],
      answer: 1,
      explanation:
        "Las células intersticiales de Cajal forman una red entre las capas musculares, generan ondas lentas y fijan la frecuencia de las contracciones. Las parietales secretan ácido, las de Paneth lisozima y las M captan antígenos.",
      simple:
        "Cajal es el metrónomo del intestino: marca el compás aunque no haya comida.",
      why: "Su pérdida en la gastroparesia o en la seudoobstrucción intestinal altera el ritmo y el tránsito.",
      trap: "Las ondas lentas no son potenciales de acción: son el ritmo de fondo sobre el que se suman los picos que contraen el músculo.",
      source: "Guyton 12e, cap. 62",
    },
    {
      id: "dig-q14",
      subject: "clinica",
      level: "clinico",
      q: "Hombre de 45 años con dolor epigástrico intenso en cinturón, náusea y vómito después de una comida copiosa con alcohol. La lipasa está cinco veces por encima del límite superior. ¿Cuál es el diagnóstico más probable?",
      options: [
        "Apendicitis aguda",
        "Colecistitis aguda",
        "Pancreatitis aguda",
        "Obstrucción intestinal alta",
      ],
      answer: 2,
      explanation:
        "El dolor epigástrico irradiado a la espalda, el antecedente de alcohol y una lipasa mayor de tres veces el límite superior son criterios suficientes para pancreatitis aguda. La colecistitis duele en el hipocondrio derecho con signo de Murphy y la apendicitis migra a la fosa iliaca derecha.",
      simple:
        "Dolor en cinturón más lipasa alta equivale a pancreatitis hasta demostrar lo contrario.",
      why: "La pancreatitis grave puede dar necrosis, hipocalcemia y falla multiorgánica; el manejo temprano cambia el pronóstico.",
      trap: "La amilasa puede ser normal en pancreatitis por hipertrigliceridemia; la lipasa es más específica y dura más días elevada.",
      source: "Guyton 12e, cap. 65",
    },
    {
      id: "dig-q15",
      subject: "clinica",
      level: "clinico",
      q: "Mujer de 28 años con diarrea crónica, distensión, pérdida de peso y anemia ferropénica. La biopsia duodenal muestra atrofia de vellosidades e hiperplasia de criptas. ¿Qué estudio de tamizaje es el más adecuado?",
      options: [
        "Anticuerpos antimitocondriales",
        "ANCA",
        "Anti-gliadina IgG",
        "Antitransglutaminasa tisular IgA",
      ],
      answer: 3,
      explanation:
        "El cuadro y la biopsia son típicos de enfermedad celíaca; el tamizaje de elección es la antitransglutaminasa tisular IgA, con confirmación por biopsia. Los antimitocondriales orientan a cirrosis biliar primaria y el ANCA a vasculitis.",
      simple:
        "Celiaquía: diarrea crónica más vellosidades planas; se busca con antitransglutaminasa IgA.",
      why: "El diagnóstico obliga a dieta sin gluten de por vida y a descartar deficiencias de hierro, folato y vitamina D.",
      trap: "En déficit de IgA el anticuerpo puede ser falsamente negativo: se solicita IgA total o se usa IgG antitransglutaminasa.",
      source: "Ross 8e, cap. 17 (p. 625)",
    },
    {
      id: "dig-q16",
      subject: "fisiologia",
      level: "examen",
      q: "¿Cuál afirmación sobre el metabolismo de la bilirrubina es correcta?",
      options: [
        "La bilirrubina conjugada es hidrosoluble, se excreta en la bilis y puede aparecer en la orina en la colestasis",
        "La bilirrubina no conjugada se filtra libremente en el riñón y tiñe la orina",
        "La conjugación de la bilirrubina ocurre en el bazo",
        "Toda la bilirrubina del organismo proviene de la dieta",
      ],
      answer: 0,
      explanation:
        "El hepatocito conjuga la bilirrubina con ácido glucurónico, lo que la hace hidrosoluble y le permite salir por la bilis; si hay obstrucción, la fracción conjugada pasa a la sangre y se filtra en la orina. La no conjugada viaja unida a la albúmina y no aparece en la orina.",
      simple:
        "Conjugada equivale a soluble: sale por bilis o por orina. No conjugada equivale a pegada a la albúmina: no se filtra.",
      why: "La diferencia entre bilirrubina directa e indirecta orienta a hemólisis, hepatopatía o colestasis.",
      trap: "La orina oscura por bilirrubina indica fracción conjugada; la orina oscura por urobilinógeno es otro mecanismo.",
      source: "Ross 8e, cap. 18 (p. 683)",
    },
  ],
  flashcards: [
    {
      id: "dig-f7",
      subject: "anatomia",
      front:
        "¿Qué tres troncos arteriales irrigan el tubo digestivo y qué territorio cubre cada uno?",
      back: "Tronco celíaco (estómago, duodeno proximal, hígado y bazo), mesentérica superior (duodeno distal a colon transverso) y mesentérica inferior (colon descendente, sigmoides y recto superior).",
      detail:
        "El ángulo esplénico es zona limítrofe entre territorios y vulnerable a isquemia.",
      source: "Moore 9e, cap. 5 (p. 707)",
    },
    {
      id: "dig-f8",
      subject: "anatomia",
      front: "¿Qué porción del páncreas es intraperitoneal?",
      back: "La cola, que se apoya en el hilio esplénico.",
      detail:
        "Cabeza, cuerpo y proceso uncinado son retroperitoneales; la cabeza se aloja en el marco duodenal.",
      source: "Moore 9e, cap. 5 (p. 707)",
    },
    {
      id: "dig-f9",
      subject: "histologia",
      front: "Epitelio normal del esófago y su cambio en el reflujo crónico",
      back: "Escamoso estratificado no queratinizado; en el esófago de Barrett cambia a cilíndrico con células caliciformes.",
      detail:
        "El esófago carece de serosa en casi toda su longitud: solo tiene adventicia.",
      source: "Ross 8e, cap. 16 (p. 583)",
    },
    {
      id: "dig-f10",
      subject: "histologia",
      front:
        "Dirección del flujo de bilis y de sangre en el lobulillo hepático",
      back: "La bilis va del centro a la periferia (canalículos hacia espacios porta); la sangre va de la periferia al centro (porta y arteria hepática hacia la vena central).",
      detail:
        "El espacio de Disse separa el endotelio fenestrado del hepatocito y por ahí pasa la linfa.",
      source: "Ross 8e, cap. 18 (p. 683)",
    },
    {
      id: "dig-f11",
      subject: "fisiologia",
      front: "¿Qué son las células intersticiales de Cajal y qué hacen?",
      back: "Son una red de células marcapaso entre las capas musculares que genera las ondas lentas y fija la frecuencia del peristaltismo.",
      detail:
        "El complejo motor migratorio barre el intestino en ayuno cada 90 a 120 minutos.",
      source: "Guyton 12e, cap. 62",
    },
    {
      id: "dig-f12",
      subject: "clinica",
      front: "Datos clave de la pancreatitis aguda",
      back: "Dolor epigástrico en cinturón, lipasa mayor de tres veces el límite superior y factores de riesgo como cálculos biliares o alcohol.",
      detail:
        "La gravedad se vigila con hipocalcemia, hipoxemia y falla orgánica.",
      source: "Guyton 12e, cap. 65",
    },
  ],
};
