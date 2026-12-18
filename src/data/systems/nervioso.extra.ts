import type { SystemExtra } from "./merge";

export const nerviosoExtra: SystemExtra = {
  guide: {
    title: "Guía de estudio: sistema nervioso",
    what: "El sistema nervioso se divide en sistema nervioso central (encéfalo y médula espinal) y sistema nervioso periférico (nervios craneales y espinales, ganglios y receptores). La neurona es su unidad funcional y la neuroglía (astrocitos, oligodendrocitos, microglía, células de Schwann y epéndimo) la sostiene, la aísla y la alimenta. Todo lo que hace el sistema nervioso se puede leer como un circuito: un receptor detecta, una vía aferente conduce, un centro integra y una vía eferente ejecuta.",
    why: "Sin sistema nervioso no hay percepción, movimiento voluntario, conciencia ni ajuste automático de la presión arterial, la respiración o la temperatura. Es la materia que conecta la anatomía con la clínica neurológica: una lesión en un punto preciso de la vía se traduce en un déficit predecible. Además, los fármacos que actúan sobre canales, sinapsis y receptores autónomos se entienden solo desde aquí.",
    how: "Estudia el sistema en tres escalas: primero la membrana (potencial de reposo, potencial de acción y conducción saltatoria), luego la sinapsis (neurotransmisor, receptores y sumación) y por último los circuitos (vías sensitivas ascendentes hacia tálamo y corteza, vías motoras descendentes con cerebelo y núcleos basales como reguladores). Para el sistema autónomo, asocia cada división con su origen anatómico, su neurotransmisor y el receptor de sus órganos blanco. Repasa siempre con correlación clínica: cada pregunta de examen suele ser una lesión anatómica o un mecanismo fisiológico aplicado.",
    traps:
      "No confundas el origen de la mielina: oligodendrocito en el sistema nervioso central y célula de Schwann en el periférico. Recuerda que la despolarización depende de la entrada de Na⁺ y que la repolarización depende de la salida de K⁺, no al revés. En el sistema autónomo, todas las neuronas preganglionares son colinérgicas y usan receptores nicotínicos, mientras que las postganglionares simpáticas usan noradrenalina sobre receptores adrenérgicos (salvo las sudoríparas, que usan acetilcolina).",
    keyRule:
      "La información sensitiva consciente hace relevo en el tálamo antes de llegar a la corteza, con excepción del olfato. La vía motora principal es la vía corticoespinal (piramidal), y su cruzamiento en el bulbo raquídeo explica que la lesión cerebral produzca hemiplejía contralateral.",
    clinical:
      "Antes de pedir estudios, localiza la lesión con una exploración neurológica ordenada: nivel de conciencia, pares craneales, fuerza, sensibilidad, reflejos y coordinación. La cefalea con rigidez de nuca obliga a descartar meningitis, y un déficit focal de inicio brusco debe tratarse como evento vascular cerebral hasta demostrar lo contrario. En las enfermedades desmielinizantes, los síntomas fluctúan y tienden a afectar varias localizaciones a lo largo del tiempo.",
  },
  physiology:
    "El potencial de reposo de la neurona (≈ −70 mV) se explica por la alta permeabilidad al potasio a través de canales de fuga y por la bomba Na⁺/K⁺ ATPasa, que saca 3 Na⁺ e introduce 2 K⁺ y mantiene los gradientes iónicos. Ante un estímulo que alcanza el umbral se abren los canales de Na⁺ dependientes de voltaje, entra sodio y la membrana se despolariza; la inactivación de esos canales y la apertura de canales de K⁺ producen la salida de potasio y la repolarización. Durante el periodo refractario absoluto no se puede generar otro potencial de acción porque los canales de Na⁺ están inactivados, y en el relativo se necesita un estímulo más intenso de lo normal para alcanzar el umbral. En los axones mielinizados los potenciales saltan de un nódulo de Ranvier a otro, aumentando la velocidad de conducción y ahorrando energía. En la sinapsis química la llegada del potencial de acción abre canales de Ca²⁺, el calcio desencadena la exocitosis del neurotransmisor hacia la hendidura sináptica y este se une a receptores del elemento postsináptico, donde genera potenciales postsinápticos excitadores (despolarización, por ejemplo por entrada de Na⁺ o Ca²⁺) o inhibidores (hiperpolarización, por ejemplo por entrada de Cl⁻ o salida de K⁺) que se suman de forma temporal y espacial.\n\nLa organización sensitiva comienza en los receptores, que transforman estímulos mecánicos, térmicos, químicos o nocivos en potenciales de acción que viajan por vías ascendentes hacia el tálamo y la corteza somatosensorial. Las vías de la columna posterior (cordones posteriores–lemnisco medial) conducen tacto fino, vibración y propiocepción consciente, mientras la vía espinotalámica conduce dolor y temperatura, y ambas cruzan la línea media para representar el hemicuerpo contralateral. En el control motor, la corteza motora primaria inicia el movimiento voluntario por la vía corticoespinal, el cerebelo compara la intención con la ejecución y corrige el error, y los núcleos basales (estriado, globo pálido, sustancia nigra y núcleo subtalámico) seleccionan e inician los programas motores. El sistema nervioso autónomo conserva la homeostasis mediante dos divisiones: el simpático (toracolumbar, T1–L2) libera noradrenalina sobre receptores alfa y beta en la mayoría de sus fibras postganglionares y actúa como respuesta de lucha o huida, mientras el parasimpático (craneosacro, III, VII, IX, X y S2–S4) libera acetilcolina sobre receptores muscarínicos y favorece el reposo y la digestión. Las neuronas preganglionares de ambas divisiones liberan acetilcolina sobre receptores nicotínicos, y cada órgano expresa un predominio de receptores adrenérgicos o muscarínicos que explica por qué agonistas y antagonistas específicos reproducen o bloquean sus efectos.",
  mnemonics: [
    {
      title: "Pares craneales por función",
      code: "Sensitivos I, II, VIII · Motores III, IV, VI, XI, XII · Mixtos V, VII, IX, X",
      detail:
        "Los pares puramente sensitivos son el olfatorio, el óptico y el vestibulococlear; los mixtos son trigémino, facial, glosofaríngeo y vago. El accesorio y el hipogloso son motores.",
    },
    {
      title: "División del sistema nervioso",
      code: "SNC = encéfalo + médula · SNP = 12 pares + 31 pares + ganglios",
      detail:
        "El sistema nervioso central integra y ordena; el periférico conecta. El periférico se divide en somático (voluntario) y autónomo, con simpático toracolumbar (T1–L2) y parasimpático craneosacro (III, VII, IX, X y S2–S4).",
    },
    {
      title: "Neurotransmisores por función",
      code: "Glutamato + · GABA − · ACh placa y autónomo · NA simpático",
      detail:
        "El glutamato es el excitador principal del SNC y el GABA el inhibidor principal; la acetilcolina actúa en la placa motora y en las neuronas preganglionares, y la noradrenalina domina las postganglionares simpáticas.",
    },
    {
      title: "Mielina: ¿oligodendrocito o Schwann?",
      code: "OLIGO = varios axones en SNC · SCHWANN = un axón en SNP",
      detail:
        "Un oligodendrocito mieliniza varios axones del sistema nervioso central; una célula de Schwann mieliniza un solo axón del periférico. En ambos casos la mielina acelera la conducción saltatoria entre nódulos de Ranvier.",
    },
  ],
  anatomia: [
    {
      term: "Tálamo e hipotálamo",
      essential:
        "El tálamo es la estación de relevo de casi todas las vías sensitivas que alcanzan la corteza, con excepción de la olfatoria; el hipotálamo regula la temperatura, el hambre, la sed, los ciclos circadianos y la hipófisis.",
      detail:
        "Ambos forman las paredes del tercer ventrículo. El tálamo también participa en el movimiento y la conciencia; el hipotálamo, organizado en núcleos, controla el sistema nervioso autónomo, la temperatura, el apetito, la sed, el ritmo circadiano y la secreción de la hipófisis.",
      why: "Las lesiones talámicas producen déficits sensitivos contralaterales y dolor central; las hipotalámicas alteran temperatura, apetito, sueño y equilibrio hidroelectrolítico.",
      how: "La información sensitiva asciende por el trigémino, los cordones posteriores y la vía espinotalámica hasta núcleos talámicos específicos (por ejemplo, VPL y VPM) y de ahí se proyecta a la corteza somatosensorial. El hipotálamo integra señales viscerales y hormonales y responde por vías autónomas y neuroendocrinas.",
      trap: "El olfato es la única modalidad sensitiva que llega a la corteza sin relevo talámico obligatorio. No confundas tálamo (relevo sensitivo) con hipotálamo (homeostasis y neuroendocrinología).",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      term: "Ventrículos cerebrales y circulación del LCR",
      essential:
        "El líquido cefalorraquídeo se produce en los plexos coroideos de los ventrículos laterales, tercero y cuarto, y circula por el sistema ventricular hasta el espacio subaracnoideo, donde baña el encéfalo y la médula espinal.",
      detail:
        "El LCR pasa del tercer al cuarto ventrículo por el acueducto mesencefálico (de Silvio) y sale al espacio subaracnoideo por los agujeros de Luschka y Magendie; se reabsorbe en las vellosidades aracnoideas hacia los senos venosos. Su volumen total es de unos 140–150 mL y se renueva varias veces al día.",
      why: "La obstrucción de su circulación causa hidrocefalia e hipertensión intracraneana; el análisis del LCR por punción lumbar es clave en meningitis, hemorragia subaracnoidea y esclerosis múltiple.",
      how: "La obstrucción a nivel del acueducto de Silvio dilata los ventrículos laterales y el tercero (hidrocefalia no comunicante), mientras la falla de reabsorción en las vellosidades aracnoideas produce hidrocefalia comunicante.",
      trap: "El acueducto de Silvio conecta el tercer y el cuarto ventrículos, no los ventrículos laterales con el tercero (eso lo hace el agujero interventricular de Monro).",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
  ],
  histologia: [
    {
      term: "Ganglios nerviosos: sensitivos y autónomos",
      essential:
        "Un ganglio es un conjunto de somas neuronales fuera del sistema nervioso central, rodeados por células satélite y tejido conjuntivo. Los ganglios sensitivos (espinales) contienen neuronas pseudounipolares y los autónomos, neuronas multipolares.",
      detail:
        "En el ganglio espinal los somas se disponen en la periferia y los axones forman un centro con fibras mielinizadas; las células satélite forman una cubierta completa alrededor de cada soma. En el ganglio autónomo las neuronas son multipolares, hay dendritas y sinapsis dentro del ganglio y las células satélite son menos numerosas.",
      why: "Distinguir ambos ganglios explica por qué la lesión de la raíz posterior da déficits sensitivos y dolor, mientras la lesión de un ganglio autónomo altera funciones viscerales o vasomotoras.",
      how: "En el ganglio espinal la neurona pseudounipolar tiene una prolongación periférica que recibe la sensibilidad y una central que entra a la médula; no hay sinapsis dentro del ganglio. En el ganglio autónomo, la neurona preganglionar hace sinapsis con la postganglionar.",
      trap: "En el ganglio sensitivo no hay sinapsis: el soma pseudounipolar solo sirve de sostén trófico al axón. Las sinapsis del sistema autónomo están en los ganglios autónomos, no en los espinales.",
      source: "Ross 8e, cap. 12 (p. 397)",
    },
    {
      term: "Cerebelo: capas de la corteza",
      essential:
        "La corteza cerebelosa tiene tres capas: molecular (externa, rica en sinapsis), de células de Purkinje (media, una sola fila de neuronas grandes) y granular (interna, con células granulosas basófilas).",
      detail:
        "Las células de Purkinje son las únicas neuronas eferentes de la corteza cerebelosa y liberan GABA (inhiben) sobre los núcleos profundos del cerebelo. Las células granulosas, muy abundantes, reciben la fibra musgosa y proyectan sus axones (fibras paralelas) hacia la capa molecular.",
      why: "El cerebelo no inicia el movimiento: lo compara con la orden motora y corrige error, tono y equilibrio; por eso su lesión da ataxia, dismetría, disdiadococinesia y nistagmo, sin parálisis.",
      how: "La información llega por fibras musgosas y trepadoras; la corteza procesa y la salida de Purkinje inhibe los núcleos profundos, que modulan las vías motoras descendentes y el tronco.",
      trap: "La capa de Purkinje es la de salida y usa GABA (inhibidora); las células granulosas usan glutamato. No confundas el orden de fuera hacia dentro: molecular, Purkinje, granular.",
      source: "Ross 8e, cap. 12 (p. 397)",
    },
  ],
  fisiologia: [
    {
      term: "Potenciales postsinápticos y sumación",
      essential:
        "Un neurotransmisor excitador genera un potencial postsináptico excitador (EPSP) que despolariza; uno inhibidor genera un potencial postsináptico inhibidor (IPSP) que hiperpolariza. La neurona dispara si la suma de todos ellos lleva el potencial de membrana al umbral.",
      detail:
        "El glutamato, principal excitador del SNC, abre receptores AMPA y NMDA que permiten la entrada de Na⁺ y Ca²⁺; el GABA abre receptores GABA-A con entrada de Cl⁻ y receptores GABA-B con salida de K⁺, y genera IPSP. La sumación espacial ocurre cuando llegan varios EPSP desde distintos puntos de la membrana al mismo tiempo; la temporal, cuando un mismo terminal dispara repetidamente en rápida sucesión.",
      why: "Los fármacos sedantes, ansiolíticos y antiepilépticos (benzodiacepinas, barbitúricos, etanol) potencian la inhibición por GABA y muestran por qué el equilibrio excitación-inhibición decide si una neurona dispara.",
      how: "Cada EPSP es un cambio local y graduado de voltaje que se propaga con decremento; en el cono axónico y el segmento inicial se integran todos los potenciales y, si se supera el umbral, se dispara un potencial de acción siguiendo la ley del todo o nada.",
      trap: "Un EPSP no es un potencial de acción: es local, graduado y no sigue la ley del todo o nada. Los IPSP no apagan el axón, solo alejan el potencial de membrana del umbral.",
      source: "Guyton 12e, unidad IX",
    },
    {
      term: "Reflejo miotático y huso neuromuscular",
      essential:
        "El reflejo miotático (de estiramiento) es monosináptico: el huso neuromuscular detecta el alargamiento del músculo, la fibra aferente Ia contacta en la médula a la motoneurona alfa del mismo músculo y lo contrae para evitar el estiramiento.",
      detail:
        "El huso se dispone en paralelo con las fibras musculares y responde al cambio de longitud y a la velocidad del estiramiento; el órgano tendinoso de Golgi, en serie con el tendón, detecta la tensión y media el reflejo inverso (relajación). La motoneurona gamma ajusta la sensibilidad del huso.",
      why: "Es la base del reflejo rotuliano (L2–L4) y del tono muscular; su exploración localiza lesiones de la raíz, del nervio o de la médula, y la hiperreflexia indica lesión de la vía motora superior.",
      how: "El estiramiento brusco del tendón activa las fibras Ia del huso, que entran por la raíz posterior y hacen sinapsis directa con la motoneurona alfa en el asta anterior; el impulso vuelve por la raíz anterior y contrae el cuádriceps.",
      trap: "El huso neuromuscular detecta longitud (estiramiento) y el órgano tendinoso de Golgi detecta tensión; no los confundas. El reflejo miotático es monosináptico, pero la inhibición del músculo antagonista (inhibición recíproca) requiere una interneurona.",
      source: "Guyton 12e, unidades IX–XI",
    },
  ],
  clinical: [
    "Síndrome de Guillain-Barré: neuropatía desmielinizante aguda posinfecciosa que cursa con debilidad ascendente y simétrica, arreflexia y disociación albuminocitológica en el LCR (proteínas altas con pocas células); vigila la capacidad vital para detectar falla respiratoria.",
    "Enfermedad de Parkinson: pérdida de neuronas dopaminérgicas de la sustancia nigra pars compacta; se manifiesta con temblor de reposo, bradicinesia, rigidez «en tubo de plomo» e inestabilidad postural, y responde a levodopa.",
    "Miastenia grave: autoanticuerpos contra el receptor nicotínico de acetilcolina de la placa motora; produce fatigabilidad con ptosis y diplopía que empeoran al final del día y puede asociarse a hiperplasia tímica o timoma.",
  ],
  questions: [
    {
      id: "ner-q7",
      subject: "anatomia",
      level: "repaso",
      q: "¿Cuál es la única modalidad sensitiva que no necesita relevo en el tálamo antes de alcanzar la corteza?",
      options: [
        "La audición",
        "El olfato",
        "La visión",
        "La propiocepción consciente",
      ],
      answer: 1,
      explanation:
        "Las vías olfatorias llegan directamente a la corteza olfatoria (corteza piriforme y sistema límbico) sin hacer relevo en el tálamo. Audición, visión y propiocepción consciente sí pasan por núcleos talámicos específicos antes de la corteza.",
      simple:
        "Todo lo que sientes pasa por el tálamo como centralita, menos el olfato, que entra directo.",
      why: "Es la excepción clásica que explica por qué ciertos olores evocan recuerdos y emociones de inmediato.",
      trap: "El olfato puede modularse por vías talámicas secundarias, pero su vía primaria a la corteza no es talamodependiente.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      id: "ner-q8",
      subject: "anatomia",
      level: "examen",
      q: "¿Por qué estructura conecta el tercer ventrículo con el cuarto ventrículo?",
      options: [
        "Agujero interventricular de Monro",
        "Vellosidades aracnoideas",
        "Acueducto mesencefálico de Silvio",
        "Agujeros de Luschka y Magendie",
      ],
      answer: 2,
      explanation:
        "El acueducto mesencefálico (de Silvio) atraviesa el mesencéfalo y une el tercer y el cuarto ventrículos. El agujero de Monro comunica los ventrículos laterales con el tercero, y los agujeros de Luschka y Magendie vacían el cuarto ventrículo al espacio subaracnoideo.",
      simple:
        "Piensa en el LCR como un río: laterales → Monro → tercero → Silvio → cuarto → Luschka y Magendie → espacio subaracnoideo.",
      why: "Su estrechamiento causaría hidrocefalia no comunicante por dilatación de los ventrículos laterales y del tercero.",
      trap: "El acueducto de Silvio no comunica los ventrículos laterales con el tercero; ese es el agujero de Monro.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      id: "ner-q9",
      subject: "histologia",
      level: "repaso",
      q: "¿Qué característica histológica distingue al ganglio espinal (sensitivo) del ganglio autónomo?",
      options: [
        "Contiene neuronas pseudounipolares con células satélite y carece de sinapsis",
        "Contiene neuronas multipolares con sinapsis internas abundantes",
        "Sus somas ocupan el centro del ganglio y los axones la periferia",
        "Está formado por axones mielinizados sin somas neuronales",
      ],
      answer: 0,
      explanation:
        "El ganglio espinal contiene somas de neuronas pseudounipolares dispuestos en la periferia, rodeados por células satélite, y no tiene sinapsis: la información solo pasa de la prolongación periférica a la central. El ganglio autónomo tiene neuronas multipolares, sinapsis entre fibras pre y postganglionares y células satélite más escasas.",
      simple:
        "En el ganglio sensitivo no se conecta nada: la neurona pseudounipolar solo conduce de un axón al otro; en el autónomo sí hay relevo sináptico.",
      why: "Explica por qué la lesión de la raíz posterior produce dolor y déficit sensitivo tan intensos y por qué los bloqueos de ganglios autónomos modifican funciones viscerales.",
      trap: "El ganglio sensitivo no es un sitio de sinapsis; el relevo sináptico del arco reflejo ocurre en el asta posterior de la médula, no en el ganglio.",
      source: "Ross 8e, cap. 12 (p. 397)",
    },
    {
      id: "ner-q10",
      subject: "histologia",
      level: "examen",
      q: "En la corteza cerebelosa, ¿qué células constituyen la única salida de información hacia los núcleos profundos del cerebelo?",
      options: [
        "Células granulosas",
        "Neuronas piramidales",
        "Células de Purkinje",
        "Células de Golgi",
      ],
      answer: 2,
      explanation:
        "Las células de Purkinje forman una sola fila en la capa media y son las únicas neuronas eferentes de la corteza cerebelosa; usan GABA y por eso inhiben a los núcleos profundos. Las células granulosas (glutamato) y las de Golgi (GABA) son interneuronas locales.",
      simple:
        "En el cerebelo, Purkinje es la que habla hacia fuera y su mensaje es inhibidor.",
      why: "El cerebelo corrige el movimiento comparando la orden con la ejecución; toda su salida cortical pasa por Purkinje.",
      trap: "Purkinje inhibe (GABA), no excita; la excitación hacia la corteza viene de fibras musgosas y trepadoras.",
      source: "Ross 8e, cap. 12 (p. 397)",
    },
    {
      id: "ner-q11",
      subject: "fisiologia",
      level: "repaso",
      q: "¿Por qué no puede generarse un nuevo potencial de acción durante el periodo refractario absoluto del axón?",
      options: [
        "Porque el potasio aún no ha salido de la célula",
        "Porque la bomba Na⁺/K⁺ está detenida",
        "Porque los canales de K⁺ dependientes de voltaje permanecen cerrados",
        "Porque los canales de Na⁺ dependientes de voltaje están inactivados",
      ],
      answer: 3,
      explanation:
        "Tras la despolarización, los canales de Na⁺ dependientes de voltaje pasan a un estado inactivado y no se pueden abrir de nuevo hasta que la membrana se repolariza. Por eso, durante el periodo refractario absoluto ningún estímulo, por intenso que sea, genera otro potencial de acción.",
      simple:
        "Los canales de sodio están trabados en inactivo: no puede entrar sodio hasta que termine la repolarización.",
      why: "El periodo refractario asegura que el potencial de acción viaje en una sola dirección y limita la frecuencia máxima de disparo.",
      trap: "El periodo refractario relativo sí permite un nuevo potencial, pero requiere un estímulo de mayor intensidad que el umbral normal.",
      source: "Guyton 12e, unidad II",
    },
    {
      id: "ner-q12",
      subject: "fisiologia",
      level: "examen",
      q: "Un mismo terminal presináptico dispara dos potenciales de acción con 1 ms de separación y los dos potenciales postsinápticos excitadores se suman antes de que el primero se disipe. ¿Qué tipo de sumación es?",
      options: [
        "Sumación espacial",
        "Sumación temporal",
        "Inhibición recíproca",
        "Potenciación a largo plazo",
      ],
      answer: 1,
      explanation:
        "La sumación temporal ocurre cuando un mismo terminal estimula repetidamente a la misma neurona postsináptica en un intervalo muy corto, de modo que los EPSP se acumulan. La sumación espacial, en cambio, resulta de varios EPSP simultáneos que llegan desde distintos sitios de la membrana.",
      simple:
        "Temporal = mismo lugar, momentos muy juntos; espacial = distintos lugares, al mismo tiempo.",
      why: "La sumación es cómo decide una neurona: integra en su cono axónico todos los EPSP e IPSP y solo dispara si alcanza el umbral.",
      trap: "Un solo EPSP rara vez produce un potencial de acción por sí mismo: es un potencial graduado que debe sumarse.",
      source: "Guyton 12e, unidad IX",
    },
    {
      id: "ner-q13",
      subject: "fisiologia",
      level: "repaso",
      q: "Al percutir el tendón rotuliano se desencadena la contracción del cuádriceps. ¿Qué receptor detecta el estiramiento rápido que inicia este reflejo?",
      options: [
        "Órgano tendinoso de Golgi",
        "Terminaciones nerviosas libres",
        "Huso neuromuscular",
        "Corpúsculo de Pacini",
      ],
      answer: 2,
      explanation:
        "El huso neuromuscular está en paralelo con las fibras musculares y detecta el cambio de longitud y la velocidad del estiramiento. Las fibras aferentes Ia llevan el impulso a la médula, donde hacen sinapsis directa con la motoneurona alfa que contrae el cuádriceps.",
      simple:
        "Huso = estiramiento (responde al estirón); Golgi = tensión (responde al jalón del tendón).",
      why: "El reflejo rotuliano explora los segmentos L2–L4; su abolición sugiere lesión de raíz o nervio periférico y su exaltación, lesión de vía motora superior.",
      trap: "El órgano tendinoso de Golgi detecta tensión y produce el reflejo inverso (relajación), no la contracción del reflejo miotático.",
      source: "Guyton 12e, unidades IX–XI",
    },
    {
      id: "ner-q14",
      subject: "fisiologia",
      level: "examen",
      q: "¿Qué receptor adrenérgico predomina en el músculo liso bronquial y, al activarse, produce broncodilatación?",
      options: ["Alfa 1", "Alfa 2", "Beta 1", "Beta 2"],
      answer: 3,
      explanation:
        "Los receptores beta 2 están en el músculo liso bronquial, en los vasos del músculo esquelético y en el útero, y su activación por catecolaminas relaja el músculo liso. Los agonistas beta 2 (salbutamol) se usan como broncodilatadores, mientras los betabloqueadores no selectivos pueden desencadenar broncoespasmo.",
      simple: "Beta 2 = dos pulmones: dilata los bronquios.",
      why: "Explica el efecto adverso de los betabloqueadores en asmáticos y el uso de salbutamol en crisis asmática.",
      trap: "El receptor beta 1 predomina en el corazón (aumenta frecuencia y contractilidad) y el alfa 1 en el músculo liso vascular (vasoconstricción).",
      source: "Guyton 12e, unidades IX–XI",
    },
    {
      id: "ner-q15",
      subject: "clinica",
      level: "clinico",
      q: "Un hombre de 35 años desarrolla debilidad ascendente y simétrica en los miembros inferiores con arreflexia, dos semanas después de una diarrea. La punción lumbar muestra proteínas elevadas con recuento de células normal. ¿Cuál es el diagnóstico más probable?",
      options: [
        "Esclerosis múltiple",
        "Síndrome de Guillain-Barré",
        "Miastenia grave",
        "Enfermedad de Parkinson",
      ],
      answer: 1,
      explanation:
        "La debilidad ascendente y simétrica con arreflexia tras una infección, más la disociación albuminocitológica del LCR (proteinorraquia alta con celularidad normal), caracteriza al síndrome de Guillain-Barré. Es una polirradiculoneuropatía desmielinizante aguda inmunomediada y puede comprometer los músculos respiratorios.",
      simple:
        "Debilidad que sube desde las piernas, reflejos apagados y LCR con proteínas altas pero pocas células: Guillain-Barré.",
      why: "El riesgo principal es la falla respiratoria; vigilar la capacidad vital y la deglución guía la necesidad de ventilación, inmunoglobulina o plasmaféresis.",
      trap: "La esclerosis múltiple es del SNC y suele dar brotes con lesiones desmielinizantes separadas en tiempo y espacio; no produce arreflexia generalizada.",
      source: "Ross 8e, cap. 12 (p. 397)",
    },
    {
      id: "ner-q16",
      subject: "clinica",
      level: "clinico",
      q: "Una mujer de 25 años consulta por ptosis palpebral bilateral y diplopía que empeoran al final del día; los anticuerpos contra el receptor de acetilcolina son positivos. ¿Qué mecanismo explica su debilidad?",
      options: [
        "Bloqueo postsináptico de los receptores nicotínicos en la placa motora",
        "Degeneración de las motoneuronas del asta anterior",
        "Desmielinización autoinmune de los axones del sistema nervioso central",
        "Pérdida de neuronas dopaminérgicas de la sustancia nigra",
      ],
      answer: 0,
      explanation:
        "La miastenia grave se debe a autoanticuerpos contra el receptor nicotínico de acetilcolina de la membrana postsináptica de la placa motora, que reducen la transmisión neuromuscular. Clínicamente da fatigabilidad que empeora con el uso y al final del día, con ptosis, diplopía y debilidad proximal.",
      simple:
        "El nervio manda la señal, pero el músculo no la escucha: faltan receptores de acetilcolina en la placa motora.",
      why: "El tratamiento incluye anticolinesterásicos (piridostigmina), inmunosupresión y, si hay timoma, timectomía; puede desencadenar crisis miasténica con falla respiratoria.",
      trap: "La miastenia grave no afecta la sensibilidad ni los reflejos osteotendinosos de forma temprana; la fatiga empeora con la actividad y mejora con el descanso.",
      source: "Guyton 12e, unidad II",
    },
  ],
  flashcards: [
    {
      id: "ner-f7",
      subject: "anatomia",
      front: "¿Qué estructura conecta el tercer ventrículo con el cuarto?",
      back: "El acueducto mesencefálico (de Silvio).",
      detail:
        "El agujero de Monro une los ventrículos laterales con el tercero; los agujeros de Luschka y Magendie vacían el cuarto al espacio subaracnoideo.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      id: "ner-f8",
      subject: "anatomia",
      front: "¿Qué pares craneales son mixtos?",
      back: "V trigémino, VII facial, IX glosofaríngeo y X vago.",
      detail:
        "Los sensitivos son I, II y VIII; los motores, III, IV, VI, XI y XII. El nervio vago es el de mayor distribución parasimpática toracoabdominal.",
      source: "Moore 9e, cap. 10 (p. 1688)",
    },
    {
      id: "ner-f9",
      subject: "histologia",
      front: "¿Qué distingue al ganglio espinal del ganglio autónomo?",
      back: "El espinal tiene neuronas pseudounipolares con células satélite y no tiene sinapsis; el autónomo tiene neuronas multipolares con sinapsis.",
      detail:
        "En el ganglio espinal los somas están en la periferia y las fibras mielinizadas en el centro.",
      source: "Ross 8e, cap. 12 (p. 397)",
    },
    {
      id: "ner-f10",
      subject: "histologia",
      front: "Capa de salida de la corteza cerebelosa y su neurotransmisor",
      back: "La capa de células de Purkinje; su neurotransmisor es GABA (inhibidor).",
      detail:
        "Corteza cerebelosa de fuera hacia dentro: molecular, células de Purkinje y granular.",
      source: "Ross 8e, cap. 12 (p. 397)",
    },
    {
      id: "ner-f11",
      subject: "fisiologia",
      front: "¿Qué es la sumación temporal y qué la espacial?",
      back: "Temporal: el mismo terminal dispara repetidamente y sus EPSP se acumulan. Espacial: varios terminales generan EPSP simultáneos en distintos puntos de la membrana.",
      detail:
        "La neurona integra los EPSP e IPSP en el cono axónico y dispara si alcanza el umbral.",
      source: "Guyton 12e, unidad IX",
    },
    {
      id: "ner-f12",
      subject: "fisiologia",
      front: "Receptores adrenérgicos: corazón y bronquios",
      back: "Beta 1 predomina en el corazón (aumenta frecuencia y contractilidad); beta 2 en el músculo liso bronquial (broncodilatación).",
      detail:
        "Alfa 1 en el músculo liso vascular produce vasoconstricción; los betabloqueadores no selectivos pueden causar broncoespasmo.",
      source: "Guyton 12e, unidades IX–XI",
    },
  ],
};
