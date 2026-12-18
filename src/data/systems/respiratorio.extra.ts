import type { SystemExtra } from "./merge";

export const respiratorioExtra: SystemExtra = {
  guide: {
    title: "Guía de estudio: sistema respiratorio",
    what: "El sistema respiratorio lleva oxígeno a la sangre y elimina dióxido de carbono. Comprende las vías aéreas de conducción (nariz, faringe, laringe, tráquea, bronquios y bronquiolos) y las unidades de intercambio (alvéolos), sostenidas por la pleura, el diafragma y la pared torácica. La bomba muscular mueve el aire, la membrana alvéolo-capilar lo difunde y la circulación lo reparte.",
    why: "Casi todas las urgencias respiratorias se explican por la falla de uno de tres componentes: la ventilación (bomba), la difusión (membrana) o la perfusión (circulación). Separar esos tres niveles permite interpretar una gasometría, elegir el estudio correcto y decidir si el paciente necesita oxígeno, broncodilatadores, ventilación mecánica o tratamiento de una causa vascular.",
    how: "Estudia el sistema en el sentido del aire: vías de conducción, unidades de intercambio, pleura y bomba muscular. En cada nivel pregúntate qué epitelio lo reviste, qué cartílago lo sostiene y qué músculo lo mueve. Después integra la fisiología: volúmenes, presiones, distensibilidad, relación ventilación-perfusión y transporte de gases. Cierra con la clínica: disnea, tos, sibilancias, hipoxemia y los patrones obstructivo y restrictivo.",
    traps:
      "Confundir la capacidad pulmonar total con la capacidad vital (la diferencia es el volumen residual); creer que la espiración en reposo es activa (es pasiva por retroceso elástico); atribuir la mayor parte del transporte de CO2 a la hemoglobina (viaja como bicarbonato); y pensar que el neumocito tipo I produce surfactante (lo produce el tipo II). Otra trampa frecuente es igualar la capacidad residual funcional con el volumen residual, cuando la primera también incluye el volumen de reserva espiratorio.",
    keyRule:
      "El alvéolo es delgado para difundir y la vía aérea es muscular para regular el flujo: la enfermedad que engruesa la membrana causa hipoxemia con gradiente alvéolo-arterial elevado, y la que obstruye el bronquiolo causa atrapamiento de aire con gradiente normal. La primera mejora con oxígeno; la segunda, con broncodilatadores y tiempo espiratorio.",
    clinical:
      "La gasometría es la brújula: PaO2 baja con PaCO2 normal o baja sugiere falla del intercambio o cortocircuito, mientras la PaCO2 alta indica falla de la bomba ventilatoria. Un tórax silencioso en el asmático grave es signo de deterioro extremo, no de mejoría.",
  },
  physiology:
    "La ventilación es un fenómeno de presiones: el diafragma desciende y los intercostales externos elevan las costillas, aumenta el volumen torácico y la presión pleural se vuelve más negativa (de −5 a −8 cm H2O), de modo que el aire entra porque la presión alveolar cae por debajo de la atmosférica. El volumen corriente es de unos 500 mL; el volumen de reserva inspiratoria, 3 000 mL; el de reserva espiratoria, 1 100 mL, y el residual, 1 200 mL, de manera que la capacidad vital ronda 4 600 mL y la capacidad pulmonar total 5 800 mL. La distensibilidad pulmonar aislada es de unos 200 mL/cm H2O y la del tórax es similar; juntas dan una distensibilidad del sistema de unos 100 mL/cm H2O, y la elastancia es su recíproco: el pulmón sano se distiende fácil y retrocede solo. El surfactante, secretado por los neumocitos tipo II, reduce la tensión superficial y, al disminuir más en los alvéolos pequeños, evita que se colapsen y estabiliza el tamaño alveolar. La ventilación alveolar (VA = frecuencia × [volumen corriente − espacio muerto]) es la que realmente participa en el intercambio, y por eso una respiración rápida y superficial ventila mucho menos que una lenta y profunda.\n\nEl intercambio gaseoso depende de la difusión a través de la membrana alvéolo-capilar, de apenas 0.2 a 0.6 µm, que equilibra la PO2 y la PCO2 en menos de un segundo de tránsito capilar. La relación ventilación/perfusión va de 0.6 en las bases a 3.3 en los vértices, con un promedio cercano a 0.8, y su desequilibrio es la causa más frecuente de hipoxemia. La hemoglobina transporta cerca del 98 % del oxígeno y su curva sigmoidea tiene una P50 de 26 a 27 mmHg; el aumento de CO2, H+, temperatura o 2,3-difosfoglicerato la desplaza a la derecha y libera oxígeno en los tejidos (efecto Bohr), mientras la unión del oxígeno facilita la salida de CO2 (efecto Haldane). El CO2 viaja un 70 % como bicarbonato por acción de la anhidrasa carbónica eritrocitaria, un 23 % como carbaminohemoglobina y un 7 % disuelto. La respiración se genera en el bulbo y la protuberancia: los quimiorreceptores centrales responden al CO2 y a los H+ del líquido cefalorraquídeo, y los periféricos de los cuerpos carotídeos y aórticos responden sobre todo a la hipoxemia.",
  mnemonics: [
    {
      title: "Volúmenes y capacidades pulmonares",
      code: "500 · 3 000 · 1 100 · 1 200",
      detail:
        "Volumen corriente 500 mL, reserva inspiratoria 3 000 mL, reserva espiratoria 1 100 mL y residual 1 200 mL. La capacidad vital suma los tres primeros (unos 4 600 mL) y la total añade el residual (unos 5 800 mL).",
    },
    {
      title: "Músculos de la respiración",
      code: "Inspira: D-I-E · Espira: A-I",
      detail:
        "Inspiración: Diafragma, Intercostales externos y Escalenos, con ayuda del esternocleidomastoideo en el esfuerzo. Espiración forzada: Abdominales e Intercostales internos.",
    },
    {
      title: "Lóbulos y fisuras",
      code: "Derecho 3-2 · Izquierdo 2-1",
      detail:
        "El pulmón derecho tiene 3 lóbulos y 2 fisuras (oblicua y horizontal). El izquierdo tiene 2 lóbulos y 1 fisura oblicua, con língula y escotadura cardíaca.",
    },
    {
      title: "Quimiorreceptores respiratorios",
      code: "Central CO2 · Periférico O2",
      detail:
        "Los centrales del bulbo vigilan el CO2 y los H+ del líquido cefalorraquídeo. Los periféricos de los cuerpos carotídeos y aórticos vigilan la caída de la PaO2 y responden en segundos.",
    },
  ],
  anatomia: [
    {
      term: "Hilio y raíz pulmonar",
      essential:
        "El hilio es la depresión medial del pulmón por donde entran el bronquio principal y la arteria pulmonar y salen las venas pulmonares, junto con los vasos bronquiales, los linfáticos y los nervios; el conjunto de esas estructuras forma la raíz pulmonar. En el hilio derecho la arteria pulmonar es anterior al bronquio principal, mientras que en el izquierdo la arteria es superior.",
      detail:
        "La raíz está envuelta por una reflexión de pleura que desciende como ligamento pulmonar. El bronquio derecho se divide antes de entrar al pulmón, por lo que el bronquio del lóbulo superior derecho es eparterial, detalle que ayuda a identificar el lado en cortes de imagen.",
      why: "Las relaciones del hilio explican el orden en que se ven las estructuras en tomografía y son la base de la disección en resecciones y trasplante pulmonar.",
      how: "Se localiza en la cara mediastínica, por arriba y detrás del corazón; en la disección se identifica primero la vena pulmonar superior, luego la arteria y al final el bronquio.",
      trap: "El hilio no es lo mismo que el pedículo, que incluye pleura y tejido conjuntivo; además, la vena pulmonar inferior es la estructura más inferior de la raíz.",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
    {
      term: "Pleura parietal y recesos pleurales",
      essential:
        "La pleura parietal se divide en porciones costal, mediastínica, diafragmática y cervical (cúpula). El receso costodiafragmático es el espacio más declive de la cavidad pleural y el primer sitio donde se acumula líquido en bipedestación.",
      detail:
        "En la espiración tranquila el borde inferior del pulmón queda unas dos costillas por arriba del receso costodiafragmático; por eso la toracocentesis se realiza en el 8.º o 9.º espacio intercostal, en la línea axilar posterior y por encima del borde superior de la costilla inferior.",
      why: "Explica la semiología del derrame pleural, la ubicación de la toracocentesis y el riesgo de punzar el hígado o el bazo si se hace demasiado bajo.",
      how: "El líquido se detecta primero por percusión mate en la base y después en la radiografía, que borra el ángulo costofrénico; en decúbito el líquido se redistribuye y el derrame puede pasar desapercibido.",
      trap: "El receso costomediastínico es anterior y el costodiafragmático es posterior e inferior; confundirlos lleva a punciones en el sitio equivocado.",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
  ],
  histologia: [
    {
      term: "Capas de la pared traqueal",
      essential:
        "La tráquea tiene, de adentro hacia afuera, mucosa con epitelio pseudoestratificado cilíndrico ciliado y lámina propia, submucosa con glándulas seromucosas, cartílago hialino en anillos incompletos y adventicia. El músculo traqueal cierra la porción posterior del anillo.",
      detail:
        "Los anillos cartilaginosos son incompletos por detrás, donde el músculo traqueal permite que el esófago se distienda durante la deglución. Al avanzar hacia los bronquios, el cartílago se fragmenta en placas y desaparece en los bronquiolos, donde el músculo liso pasa a ser la pared principal.",
      why: "Explica por qué la tráquea no colapsa en la inspiración forzada y por qué el asma, que afecta bronquiolos sin cartílago, responde a broncodilatadores.",
      how: "En un corte transversal se reconocen la luz, el epitelio, la lámina propia, las glándulas de la submucosa, los anillos de cartílago y la adventicia que la une a las estructuras vecinas.",
      trap: "El epitelio es pseudoestratificado, no estratificado: todas las células apoyan en la lámina basal aunque no todas alcancen la superficie.",
      source: "Ross 8e, cap. 19 (p. 719)",
    },
    {
      term: "Bronquiolos y células de Club",
      essential:
        "Los bronquiolos carecen de cartílago y de glándulas, y su epitelio pasa de pseudoestratificado a cúbico simple ciliado con células de Club. Estas células secretan proteínas surfactantes, detoxifican agentes inhalados y son progenitoras del epitelio bronquiolar.",
      detail:
        "Los bronquiolos terminales se continúan con los bronquiolos respiratorios, donde aparecen alvéolos aislados y el epitelio se adelgaza hasta el neumocito tipo I. La pared bronquiolar está dominada por músculo liso, cuya contracción explica la obstrucción reversible del asma.",
      why: "La vía aérea pequeña es el sitio principal de la obstrucción en asma y EPOC, y las células de Club son candidatas en las terapias de regeneración pulmonar.",
      how: "En una micrografía se identifican por su citoplasma cúbico con gránulos apicales y sin cilios, intercaladas entre células ciliadas; en la pared no se ven cartílago ni glándulas.",
      trap: "Las células de Club no son neumocitos tipo II: comparten la secreción de surfactante, pero su localización es bronquiolar y su perfil de marcadores es distinto.",
      source: "Ross 8e, cap. 19 (p. 719)",
    },
  ],
  fisiologia: [
    {
      term: "Espirometría y patrones obstructivo y restrictivo",
      essential:
        "La espirometría mide la capacidad vital forzada (CVF), el volumen espiratorio forzado en el primer segundo (FEV1) y el cociente FEV1/CVF. Un cociente menor de 0.70 después de broncodilatador define obstrucción; una CVF reducida con cociente normal o alto orienta a restricción.",
      detail:
        "En la obstrucción hay atrapamiento aéreo, aumento del volumen residual y de la capacidad pulmonar total, y la curva flujo-volumen muestra una porción espiratoria cóncava. En la restricción todos los volúmenes están reducidos, pero los flujos son normales o altos para el volumen movilizado.",
      why: "Es la prueba de función pulmonar más usada: confirma la sospecha de asma o EPOC, cuantifica la gravedad y monitoriza la respuesta al tratamiento.",
      how: "El paciente inspira al máximo y espira con fuerza sostenida al menos seis segundos; se repite hasta obtener tres maniobras aceptables y se reporta la mejor. La prueba broncodilatadora compara antes y después de un agonista beta-2 de acción corta.",
      trap: "Un cociente FEV1/CVF normal no descarta obstrucción si la CVF también está muy reducida, y la espirometría no mide el volumen residual, que requiere pletismografía o dilución de helio.",
      source: "Guyton 12e, cap. 38",
    },
    {
      term: "Equilibrio ácido-base respiratorio",
      essential:
        "El CO2 es el ácido volátil del organismo: su retención aumenta los H+ y produce acidosis respiratoria, y su eliminación excesiva produce alcalosis respiratoria. El riñón compensa en horas a días ajustando la reabsorción de bicarbonato y la excreción de H+.",
      detail:
        "En la acidosis respiratoria crónica el bicarbonato sube unos 4 mEq/L por cada 10 mmHg de aumento de la PaCO2; en la alcalosis respiratoria crónica baja unos 4 a 5 mEq/L por cada 10 mmHg de descenso. La compensación nunca devuelve el pH por completo a la normalidad.",
      why: "Permite interpretar una gasometría en el paciente con EPOC, asma grave o ventilación mecánica, y distinguir un trastorno agudo de uno crónico.",
      how: "Se lee primero el pH, luego la PaCO2 y el bicarbonato, y al final se calcula la compensación esperada; si el pH es normal con PaCO2 alta y bicarbonato alto, el trastorno es crónico y compensado.",
      trap: "No todo paciente con PaCO2 elevada tiene acidosis: en la EPOC compensada el pH puede ser normal o cercano a lo normal, y la elevación del bicarbonato lo delata.",
      source: "Guyton 12e, cap. 41",
    },
  ],
  clinical: [
    "El tromboembolismo pulmonar produce hipoxemia con gradiente alvéolo-arterial elevado y, con frecuencia, hipocapnia por hiperventilación; una gasometría normal no lo descarta.",
    "En la crisis asmática, la desaparición de las sibilancias junto con somnolencia y cianosis (tórax silencioso) indica obstrucción crítica y riesgo de paro respiratorio, no mejoría.",
    "El síndrome de dificultad respiratoria aguda se reconoce por hipoxemia grave con PaO2/FiO2 menor de 300, infiltrados bilaterales no explicados por el corazón y lesión de la membrana alvéolo-capilar; el manejo incluye ventilación protectora con volúmenes bajos.",
  ],
  questions: [
    {
      id: "res-q7",
      subject: "anatomia",
      level: "repaso",
      q: "¿Qué nervio proporciona la inervación motora principal del diafragma y de qué raíces espinales proviene?",
      options: [
        "Nervio vago (X), C1–C3",
        "Nervio frénico, C3–C5",
        "Nervios intercostales, T7–T12",
        "Nervio torácico largo, C5–C7",
      ],
      answer: 1,
      explanation:
        "El nervio frénico, formado por raíces C3, C4 y C5, es la fuente motora del diafragma; desciende por el mediastino y se divide en ramas terminales antes de entrar en el músculo. Los intercostales inervan la pared torácica y el torácico largo, el serrato anterior.",
      simple:
        "El diafragma respira con el frénico; si ese nervio se lesiona, el hemidiafragma afectado sube en vez de bajar con la inspiración.",
      why: "Explica la parálisis diafragmática después de cirugía de cuello o de mediastino y la disnea que empeora en decúbito.",
      trap: "El frénico también lleva fibras sensitivas del pericardio y de la pleura; no confundirlo con el vago, que da la sensibilidad de la mucosa.",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
    {
      id: "res-q8",
      subject: "anatomia",
      level: "examen",
      q: "¿Cuál de las porciones de la pleura parietal tapiza la cara superior del diafragma?",
      options: [
        "Pleura costal",
        "Pleura mediastínica",
        "Pleura cervical (cúpula)",
        "Pleura diafragmática",
      ],
      answer: 3,
      explanation:
        "La pleura parietal se divide en costal, mediastínica, diafragmática y cervical. La diafragmática cubre el diafragma y forma el piso del receso costodiafragmático, donde se acumula el líquido pleural en bipedestación.",
      simple:
        "Cuatro paredes, cuatro pleuras: costillas, mediastino, diafragma y cúpula del cuello.",
      why: "Guía la toracocentesis y explica dónde se observa primero un derrame pleural.",
      trap: "La cúpula pleural (porción cervical) asciende por encima de la clavícula; una punción supraclavicular puede lesionarla y causar neumotórax.",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
    {
      id: "res-q9",
      subject: "histologia",
      level: "repaso",
      q: "¿Qué células de los bronquiolos secretan proteínas surfactantes, detoxifican agentes inhalados y actúan como progenitoras del epitelio?",
      options: [
        "Neumocitos tipo II",
        "Células de Club (Clara)",
        "Células caliciformes",
        "Células ciliadas",
      ],
      answer: 1,
      explanation:
        "Las células de Club, antes llamadas de Clara, son cúbicas no ciliadas con gránulos apicales; secretan proteínas surfactantes, detoxifican mediante citocromo P450 y proliferan para regenerar el bronquiolo. Los neumocitos tipo II cumplen una función equivalente en el alvéolo.",
      simple:
        "En el bronquiolo manda la célula de Club; en el alvéolo, el neumocito tipo II.",
      why: "Son la primera línea de defensa de la vía aérea pequeña y su daño participa en la EPOC.",
      trap: "La célula de Club no es un neumocito tipo II: comparte funciones, pero su ubicación y su papel progenitor son bronquiolares.",
      source: "Ross 8e, cap. 19 (p. 719)",
    },
    {
      id: "res-q10",
      subject: "histologia",
      level: "examen",
      q: "La pleura visceral está revestida por un epitelio plano simple de origen mesodérmico. ¿Cómo se llama ese revestimiento?",
      options: [
        "Mesotelio",
        "Endotelio",
        "Epitelio pseudoestratificado",
        "Urotelio",
      ],
      answer: 0,
      explanation:
        "La pleura, el peritoneo y el pericardio están tapizados por mesotelio, un epitelio escamoso simple derivado del mesodermo. El endotelio tapiza los vasos y el urotelio, la vía urinaria.",
      simple:
        "Mesotelio es la piel interna de las cavidades serosas; endotelio es la de los vasos.",
      why: "El mesotelioma maligno se origina en estas células y se asocia a la exposición al asbesto.",
      trap: "Mesotelio y endotelio se ven parecidos al microscopio; se distinguen por su localización y por marcadores como la calretinina y el WT1.",
      source: "Ross 8e, cap. 19 (p. 719)",
    },
    {
      id: "res-q11",
      subject: "fisiologia",
      level: "repaso",
      q: "Un paciente tiene una capacidad pulmonar total de 6 L y una capacidad vital de 4.5 L. ¿Cuál es su volumen residual?",
      options: ["0.5 L", "1.0 L", "1.5 L", "2.5 L"],
      answer: 2,
      explanation:
        "La capacidad pulmonar total es la suma de la capacidad vital y el volumen residual: 6 − 4.5 = 1.5 L. El volumen residual no se mide con espirometría simple porque es el aire que queda después de una espiración máxima.",
      simple: "TLC = CV + VR; si te dan dos, resta.",
      why: "El volumen residual y la capacidad residual funcional explican el atrapamiento de aire y se miden con pletismografía o dilución de helio.",
      trap: "La capacidad residual funcional no es el volumen residual: la primera suma el volumen de reserva espiratorio.",
      source: "Guyton 12e, cap. 38",
    },
    {
      id: "res-q12",
      subject: "fisiologia",
      level: "examen",
      q: "¿Cuál de las siguientes situaciones desplaza la curva de disociación de la hemoglobina a la derecha y favorece la liberación de oxígeno en los tejidos?",
      options: [
        "Descenso de la PCO2",
        "Aumento del pH",
        "Descenso de la temperatura",
        "Aumento de los H+ y de la temperatura",
      ],
      answer: 3,
      explanation:
        "El aumento de CO2, H+, temperatura y 2,3-difosfoglicerato reduce la afinidad de la hemoglobina por el oxígeno y desplaza la curva a la derecha (efecto Bohr), lo que libera O2 en el tejido activo. Lo contrario (alcalosis, hipocapnia, hipotermia) la desplaza a la izquierda y retiene el oxígeno.",
      simple:
        "El músculo que trabaja produce calor, CO2 y ácido: las tres cosas empujan a la hemoglobina a soltar su oxígeno justo ahí.",
      why: "Explica por qué la hipotermia y la alcalosis dificultan la oxigenación tisular y por qué la P50 se usa en investigación.",
      trap: "El efecto Bohr cambia la afinidad, no la capacidad máxima de transporte: la hemoglobina sigue cargando cuatro moléculas de O2, solo las suelta con más facilidad.",
      source: "Guyton 12e, cap. 41",
    },
    {
      id: "res-q13",
      subject: "fisiologia",
      level: "examen",
      q: "¿Cómo se denomina la región pulmonar que está ventilada pero no perfundida?",
      options: [
        "Espacio muerto fisiológico",
        "Cortocircuito fisiológico",
        "Unidad con relación V/Q de 0.8",
        "Efecto Haldane",
      ],
      answer: 0,
      explanation:
        "El espacio muerto fisiológico es la suma del espacio muerto anatómico (vías de conducción) y el alveolar de alvéolos ventilados sin perfusión, como en el tromboembolismo. El cortocircuito es lo contrario: perfusión sin ventilación, con relación V/Q de cero.",
      simple:
        "Espacio muerto es el aire que entra y no se usa; cortocircuito es la sangre que pasa y no se oxigena.",
      why: "Distingue dos causas de hipoxemia con mecanismos y tratamientos distintos.",
      trap: "El espacio muerto anatómico es fijo (unos 150 mL); el fisiológico aumenta en la enfermedad y puede superar el 50 % del volumen corriente.",
      source: "Guyton 12e, cap. 39",
    },
    {
      id: "res-q14",
      subject: "clinica",
      level: "clinico",
      q: "Mujer de 48 años, en el posoperatorio de una artroplastia de rodilla, con disnea súbita, dolor pleurítico y taquicardia. La gasometría muestra PaO2 de 58 mmHg, PaCO2 de 30 mmHg y gradiente alvéolo-arterial elevado. ¿Cuál es el diagnóstico más probable?",
      options: [
        "Tromboembolismo pulmonar",
        "Neumonía adquirida en la comunidad",
        "Crisis asmática",
        "Neumotórax espontáneo simple",
      ],
      answer: 0,
      explanation:
        "El cuadro posoperatorio con disnea súbita, hipoxemia, hipocapnia por hiperventilación y gradiente alvéolo-arterial elevado es típico de tromboembolismo pulmonar: hay áreas ventiladas sin perfusión (espacio muerto) y otras con cortocircuito. La neumonía suele dar fiebre e infiltrado, el asma sibilancias y el neumotórax ausencia de ruidos respiratorios con desviación del mediastino.",
      simple:
        "Después de cirugía mayor, disnea súbita con hipoxemia e hipocapnia: piensa en émbolo.",
      why: "El tromboembolismo pulmonar es una causa frecuente de muerte evitable y su tratamiento depende de la sospecha temprana.",
      trap: "Una radiografía de tórax normal no descarta tromboembolismo pulmonar, y la gasometría puede ser normal en casos pequeños.",
      source: "Guyton 12e, cap. 39",
    },
    {
      id: "res-q15",
      subject: "clinica",
      level: "clinico",
      q: "Un asmático en crisis grave presenta somnolencia, cianosis y ausencia de sibilancias a la auscultación. ¿Cómo se interpreta este hallazgo?",
      options: [
        "Mejoría de la crisis por respuesta al tratamiento",
        "Efecto esperado del salbutamol nebulizado",
        "Signo de gravedad extrema por flujo aéreo muy bajo, con riesgo de paro",
        "Neumotórax espontáneo como única explicación",
      ],
      answer: 2,
      explanation:
        "El tórax silencioso aparece cuando el broncoespasmo y el tapón de moco reducen tanto el flujo que el aire no genera sibilancias; junto con somnolencia y cianosis indica insuficiencia respiratoria inminente y obliga a manejo inmediato. La mejoría real se acompaña de menos trabajo respiratorio y mejor oxigenación, no de silencio auscultatorio.",
      simple:
        "Menos ruido no siempre es mejor: en el asma grave el silencio es la antesala del paro.",
      why: "Es un error clásico confundir la desaparición de las sibilancias con mejoría clínica.",
      trap: "La somnolencia en el asmático grave puede deberse a hipercapnia, no a cansancio; es un signo de alarma.",
      source: "Guyton 12e, cap. 42",
    },
    {
      id: "res-q16",
      subject: "fisiologia",
      level: "examen",
      q: "Los quimiorreceptores que responden de forma más rápida y potente a la caída de la PaO2 se localizan en:",
      options: [
        "El bulbo raquídeo y la protuberancia",
        "La pared alveolar y el intersticio pulmonar",
        "El seno venoso y la aurícula derecha",
        "Los cuerpos carotídeos y los cuerpos aórticos",
      ],
      answer: 3,
      explanation:
        "Los quimiorreceptores periféricos de los cuerpos carotídeos (nervio glosofaríngeo) y aórticos (nervio vago) detectan la hipoxemia y responden en segundos, con un efecto potente sobre la ventilación. Los centrales del bulbo responden al CO2 y a los H+ del líquido cefalorraquídeo, no a la hipoxemia.",
      simple:
        "El cerebro vigila el CO2; los cuerpos carotídeos vigilan el oxígeno.",
      why: "Explica por qué un paciente con EPOC que retiene CO2 requiere vigilancia cuando recibe oxígeno a concentraciones altas.",
      trap: "La hipoxia estimula los receptores periféricos, pero en la EPOC crónica el centro respiratorio se adapta al CO2 alto y depende en parte del estímulo hipóxico para ventilar.",
      source: "Guyton 12e, cap. 42",
    },
  ],
  flashcards: [
    {
      id: "res-f7",
      subject: "anatomia",
      front: "¿Qué nervio inerva el diafragma y de qué raíces proviene?",
      back: "El nervio frénico, de las raíces C3, C4 y C5.",
      detail:
        "Desciende por el mediastino y aporta fibras motoras al diafragma y sensitivas al pericardio y a la pleura; su lesión produce parálisis diafragmática.",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
    {
      id: "res-f8",
      subject: "anatomia",
      front: "¿Dónde se acumula primero el líquido pleural en bipedestación?",
      back: "En el receso costodiafragmático, el punto más declive de la cavidad pleural.",
      detail:
        "Por eso la toracocentesis se hace en el 8.º o 9.º espacio intercostal, en la línea axilar posterior y por encima del borde superior de la costilla inferior.",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
    {
      id: "res-f9",
      subject: "histologia",
      front: "¿Cuáles son las capas de la pared traqueal?",
      back: "Mucosa, submucosa, cartílago hialino en anillos incompletos y adventicia.",
      detail:
        "El músculo traqueal cierra la porción posterior del anillo y las glándulas seromucosas se ubican en la submucosa.",
      source: "Ross 8e, cap. 19 (p. 719)",
    },
    {
      id: "res-f10",
      subject: "histologia",
      front:
        "¿Qué células del bronquiolo secretan proteínas surfactantes y detoxifican agentes inhalados?",
      back: "Las células de Club, antes llamadas células de Clara.",
      detail:
        "Son cúbicas, no ciliadas, con gránulos apicales, y actúan como progenitoras del epitelio bronquiolar.",
      source: "Ross 8e, cap. 19 (p. 719)",
    },
    {
      id: "res-f11",
      subject: "fisiologia",
      front:
        "¿Qué volúmenes pulmonares no se pueden medir con espirometría simple?",
      back: "El volumen residual, la capacidad residual funcional y la capacidad pulmonar total.",
      detail:
        "Se miden con pletismografía, dilución de helio o lavado de nitrógeno.",
      source: "Guyton 12e, cap. 38",
    },
    {
      id: "res-f12",
      subject: "fisiologia",
      front: "¿Qué es el efecto Bohr?",
      back: "El desplazamiento a la derecha de la curva de la hemoglobina por aumento de CO2, H+, temperatura o 2,3-difosfoglicerato, que libera oxígeno en los tejidos.",
      detail:
        "El efecto Haldane es el fenómeno inverso: la oxigenación de la hemoglobina facilita la salida de CO2.",
      source: "Guyton 12e, cap. 41",
    },
  ],
};
