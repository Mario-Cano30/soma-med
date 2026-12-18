import type { SystemExtra } from "./merge";

export const sangreInmuneExtra: SystemExtra = {
  guide: {
    title: "Guía de estudio: sangre e inmunidad",
    what: "La sangre es un tejido conectivo líquido formado por eritrocitos, leucocitos y plaquetas suspendidos en plasma. La inmunidad es la red de órganos, células y moléculas que defiende al cuerpo y distingue lo propio de lo ajeno: médula ósea y timo (primarios), ganglios, bazo y MALT (secundarios), más el sistema del complemento y los anticuerpos.",
    why: "Casi todas las especialidades dependen de este sistema: una anemia, una infección, una transfusión o un sangrado se explican con cuatro preguntas: ¿hay suficientes eritrocitos?, ¿hay suficientes defensas?, ¿coagula bien?, ¿el sistema inmune ataca lo correcto?",
    how: "La médula ósea produce todas las células a partir de la célula madre hematopoyética: la línea mieloide da eritrocitos, plaquetas (desde megacariocitos), granulocitos y monocitos; la linfoide da linfocitos T (maduran en el timo) y B (maduran en la médula). La eritropoyetina renal ajusta la producción de eritrocitos según la oxigenación; la trombopoyetina hepática regula las plaquetas. La inmunidad innata actúa en minutos (barreras, fagocitosis, complemento); la adaptativa tarda días pero genera memoria y anticuerpos. La hemostasia se detiene en tres fases: vasoconstricción, tapón plaquetario y red de fibrina.",
    traps:
      "Confundir los órganos primarios con los secundarios (el timo madura linfocitos, no los activa); creer que el grupo O tiene antígenos (no tiene) o que AB tiene anticuerpos (no tiene); olvidar que la vitamina K solo afecta a los factores II, VII, IX, X y proteínas C y S; y pensar que la vía intrínseca se explora con el tiempo de protrombina (es con el TPTa).",
    keyRule:
      "Para transfundir eritrocitos, el concentrado es compatible si el receptor no tiene anticuerpos contra los antígenos del donador: O negativo es donador universal y AB positivo receptor universal.",
    clinical:
      "El hemograma separa tres series: eritroide (hemoglobina, VCM), leucocitaria (recuento y fórmula diferencial) y plaquetaria. Ante una anemia, el primer paso práctico es el VCM: microcítica (ferropenia, talasemia, enfermedad crónica), normocítica (pérdida aguda, hemólisis, fallo medular) o macrocítica (déficit de B12/folato, alcohol, hipotiroidismo).",
  },
  physiology:
    "Eritropoyesis y transporte de oxígeno (Guyton, cap. 33). En el adulto la hematopoyesis ocurre en la médula ósea de esternón, vértebras, costillas, pelvis y fémur proximal. La célula madre mieloide da proeritroblastos que maduran a normoblastos, expulsan su núcleo como reticulocitos y finalmente eritrocitos: el proceso tarda unos 7 días y requiere hierro, vitamina B12 y folato. La hipoxia renal aumenta la eritropoyetina, que rescata la eritropoyesis y madura los reticulocitos. El eritrocito maduro vive unos 120 días, no tiene mitocondrias y obtiene ATP por glucólisis; su hemoglobina transporta O2 (curva sigmoidea con efecto Bohr: la acidez y el aumento de 2,3-BPG desplazan la curva a la derecha y liberan más oxígeno en los tejidos) y CO2 (como carbaminohemoglobina y bicarbonato). La hemólisis fisiológica ocurre en bazo e hígado: el grupo hemo se convierte en bilirrubina no conjugada y el hierro se recicla.\n\nLeucocitos e inmunidad (Guyton, cap. 34–35). La inflamación aguda sigue una secuencia: marginación, rodamiento mediado por selectinas, adhesión firme por integrinas, diapédesis y quimiotaxis hacia C5a, leucotrieno B4 e IL-8. El neutrófilo fagocita bacterias opsonizadas con IgG y C3b, genera radicales libres por estallido respiratorio y muere formando pus. Los monocitos se convierten en macrófagos en los tejidos y presentan antígeno a los linfocitos T CD4 a través de MHC II. El linfocito B activado se convierte en célula plasmática que secreta IgM primero y luego IgG; la IgE media alergia y parasitosis, la IgA protege mucosas y la IgM es pentámero. Los linfocitos T CD8 citotóxicos reconocen antígenos en MHC I y matan células infectadas o tumorales; los CD4 colaboradores amplifican la respuesta. Los ganglios filtran la linfa y el bazo filtra la sangre: la pulpa roja elimina eritrocitos envejecidos y la blanca monta la respuesta inmune.\n\nHemostasia y grupos sanguíneos (Guyton, cap. 36–37). Tras la lesión vascular, la vasoconstricción refleja y la endotelina reducen el flujo; las plaquetas se adhieren al colágeno por el factor de von Willebrand, se activan y agregan formando el tapón primario (tromboxano A2, ADP). La coagulación secundaria amplifica: la vía extrínseca se inicia por el factor tisular (III) unido al factor VII y se mide con el tiempo de protrombina (TP); la intrínseca por contacto (XII, XI, IX, VIII) y se mide con el TPTa; ambas convergen en la vía común (X, V, II protrombina → trombina → I fibrinógeno → fibrina). La vitamina K es necesaria para carboxilar los factores II, VII, IX, X y las proteínas C y S. La plasmina disuelve la fibrina (fibrinólisis) y el dímero D es su marcador. En el sistema ABO, el grupo A tiene antígeno A y anticuerpos anti-B; el B al revés; el AB tiene ambos y ningún anticuerpo; el O ninguno y ambos anticuerpos. El Rh es el antígeno D y la inmunoglobulina anti-D previene la enfermedad hemolítica del recién nacido.",
  mnemonics: [
    {
      title: "Factores de coagulación que dependen de vitamina K",
      code: "2 · 7 · 9 · 10 — «1972»",
      detail:
        "Factores II (protrombina), VII, IX y X, más las proteínas C y S. La warfarina los antagoniza.",
    },
    {
      title: "Leucocitos en orden de abundancia",
      code: "«Nunca Le Eches Eos Basura»",
      detail:
        "Neutrófilos 60–70 %, Linfocitos 20–30 %, Monocitos 2–8 %, Eosinófilos 1–4 %, Basófilos 0.5–1 %. De más a menos abundante.",
    },
    {
      title: "Vías de la coagulación",
      code: "Extrínseca: 3 + 7; Intrínseca: 12-11-9-8; Común: 10-5-2-1",
      detail:
        "Extrínseca la dispara el factor tisular (III) con VII y se mide con TP; intrínseca empieza por contacto y se mide con TPTa; ambas llegan a X → V → II → I.",
    },
    {
      title: "Inmunoglobulinas",
      code: "GAMED",
      detail:
        "IgG (la más abundante, cruza placenta), IgA (mucosas), IgM (pentámero, primera respuesta), IgE (alergia y parásitos), IgD (receptor del linfocito B).",
    },
  ],
  anatomia: [
    {
      term: "Sistema linfático: vasos, ganglios y conductos",
      essential:
        "Los capilares linfáticos recogen el líquido intersticial, lo conducen por vasos con válvulas y ganglios intercalados y lo devuelven a la circulación venosa: el conducto torácico drena los tres cuartos inferiores y el lado izquierdo del cuerpo; el conducto linfático derecho, solo el cuadrante superior derecho.",
      detail:
        "El conducto torácico nace de la cisterna del quilo, asciende por el tórax y desemboca en el ángulo yugulosubclavio izquierdo (o en el tronco braquiocefálico). Los ganglios se agrupan en regiones: cervicales, axilares, mediastínicos, mesentéricos e inguinales. La linfa del intestino transporta los quilomicrones de la grasa absorbida.",
      why: "Explica dónde buscar adenopatías, cómo se disemina un tumor (vía linfática a ganglios centinela) y por qué una obstrucción linfática produce linfedema.",
      how: "La linfa avanza gracias a válvulas, la contracción de músculos liso de los vasos y los cambios de presión torácica; los ganglios frenan y filtran el líquido, enriqueciéndolo de linfocitos.",
      trap: "El conducto torácico drena también el miembro inferior izquierdo y la mitad izquierda de cabeza, cuello y tórax, además de todo el abdomen y ambos miembros inferiores. El conducto linfático derecho es pequeño: solo drena la mitad derecha de cabeza y cuello, el miembro superior derecho y el hemitórax derecho.",
      source: "Ross 8e, cap. 14 (p. 489)",
    },
  ],
  histologia: [
    {
      term: "Eritropoyesis y reticulocito",
      essential:
        "El eritrocito se forma en la médula ósea a partir de la célula madre mieloide en unos 7 días: proeritroblasto → eritroblasto basófilo → policromatófilo → ortocromático (normoblasto) → reticulocito → eritrocito. El reticulocito es anucleado, aún conserva ribosomas y representa 0.5 a 1.5 % de los eritrocitos circulantes.",
      detail:
        "La eritropoyetina renal estimula la diferenciación y la liberación de reticulocitos; el hierro se transporta con transferrina y se almacena como ferritina. La maduración necesita vitamina B12 y folato para sintetizar ADN. El reticulocito tiñe azulado con colorantes vitales (azul de cresilo) y madura en 1–2 días en bazo y médula.",
      why: "El recuento de reticulocitos distingue si una anemia se debe a falta de producción (reticulocitos bajos: fallo medular, déficit de hierro) o a pérdida o hemólisis (reticulocitos altos: la médula responde).",
      how: "La célula expulsa el núcleo antes de salir a la sangre, degrada sus organelos y acumula hemoglobina hasta el 95 % del contenido proteico. Si falta hierro, la síntesis de hemo se frena y la célula queda microcítica e hipocrómica.",
      trap: "El reticulocito NO tiene núcleo pero SÍ ribosomas y ARN; el normoblasto (eritroblasto ortocromático) todavía tiene núcleo. El frotis con reticulocitos aumentados orienta a hemólisis o hemorragia reciente.",
      source: "Ross 8e, cap. 10 (p. 307)",
    },
    {
      term: "Linfocitos T: MHC, CD4 y CD8",
      essential:
        "Los linfocitos T maduran en el timo y reconocen péptidos presentados por moléculas MHC. El T cooperador CD4 reconoce MHC clase II (presente en células presentadoras de antígeno: dendríticas, macrófagos, linfocitos B); el T citotóxico CD8 reconoce MHC clase I (presente en todas las células nucleadas).",
      detail:
        "En el timo, la selección positiva conserva los T capaces de reconocer MHC propio y la selección negativa elimina los autorreactivos. Los T reguladores (FoxP3+) frenan la respuesta y previenen autoinmunidad. Los T colaboradores se dividen en Th1, Th2, Th17 y Tfh según las citoquinas que producen.",
      why: "Este sistema explica la restricción por MHC de la respuesta inmune, el ataque a células infectadas o tumorales por CD8, y por qué el VIH (que infecta CD4) deja al paciente sin coordinación de la respuesta.",
      how: "La célula dendrítica captura el antígeno en el tejido, migra al ganglio y lo presenta en MHC II al T CD4, que se activa y libera IL-2 (proliferación) y citoquinas que ayudan al B y al CD8. El CD8 reconoce el péptido en MHC I y libera perforinas y granzimas que inducen apoptosis.",
      trap: "MHC I → CD8; MHC II → CD4. «1×8 = 8» es la regla para recordar que MHC I va con CD8. Las células presentadoras profesionales (dendríticas, macrófagos, B) expresan MHC II; las demás, solo MHC I.",
      source: "Ross 8e, cap. 14 (p. 489)",
    },
  ],
  fisiologia: [
    {
      term: "Fagocitosis y respuesta inflamatoria aguda",
      essential:
        "Ante una infección, los neutrófilos y monocitos salen de la sangre hacia el tejido: marginación, rodamiento (selectinas), adhesión firme (integrinas), diapédesis y quimiotaxis. Allí fagocitan microbios opsonizados con IgG y C3b y los destruyen con radicales libres y enzimas lisosomales.",
      detail:
        "El estallido respiratorio depende de la NADPH oxidasa; su defecto causa enfermedad granulomatosa crónica. Las citoquinas proinflamatorias (TNF-α, IL-1, IL-6) inducen fiebre y reactantes de fase aguda (PCR, fibrinógeno). Los macrófagos presentan antígeno y secretan IL-12 para activar Th1 y NK.",
      why: "Los cuatro signos cardinales de la inflamación (rubor, calor, tumor y dolor) se explican por la vasodilatación y el aumento de permeabilidad inducidos por histamina, prostaglandinas y citoquinas; la pérdida de función aparece cuando el daño es intenso.",
      how: "La quimiotaxis sigue gradientes de C5a, leucotrieno B4, IL-8 y péptidos bacterianos; la opsonización con C3b e IgG permite que el fagocito los reconozca por receptores específicos. El fagolisosoma se acidifica y se fusiona con gránulos.",
      trap: "Los glucocorticoides frenan la inflamación pero también enmascaran la fiebre y retrasan la cicatrización. La neutrofilia con desviación a la izquierda sugiere infección bacteriana aguda.",
      source: "Guyton 12e, unidad VI",
    },
  ],
  clinical: [
    "El tiempo de tromboplastina parcial activada (TPTa) explora la vía intrínseca y el tiempo de protrombina (TP) la extrínseca; la warfarina alarga el TP porque inhibe la vitamina K, y la heparina alarga el TPTa.",
    "Anemia ferropénica: microcítica e hipocrómica con ferritina baja; anemia megaloblástica: macrocítica con neutrófilos hipersegmentados por déficit de vitamina B12 o folato.",
    "La trombocitopenia inmune (PTI) se presenta con petequias y moretones, plaquetas aisladas bajas y coagulación normal; en la coagulación intravascular diseminada (CID) hay trombocitopenia con TP y TPTa alargados, fibrinógeno bajo y dímero D elevado.",
  ],
  questions: [
    {
      id: "san-q7",
      subject: "histologia",
      level: "repaso",
      q: "¿Cómo se llama el eritrocito inmaduro anucleado que aún conserva ribosomas y suele representar entre 0.5 y 1.5 % de los eritrocitos circulantes?",
      options: [
        "Normoblasto",
        "Reticulocito",
        "Megacariocito",
        "Eritroblasto basófilo",
      ],
      answer: 1,
      explanation:
        "El reticulocito es el último precursor antes del eritrocito maduro: ya expulsó el núcleo pero conserva ribosomas y ARN, que se tiñen con colorantes vitales como el azul de cresilo. Su aumento indica que la médula está respondiendo (hemólisis o hemorragia).",
      simple:
        "Reticulocito = eritrocito «casi listo»: sin núcleo pero con ribosomas. Si sube, la médula está trabajando.",
      why: "El recuento de reticulocitos separa las anemias por falta de producción de las anemias con respuesta medular adecuada.",
      trap: "El normoblasto todavía tiene núcleo; el reticulocito no. No confundas reticulocito con reticulina (fibras de colágeno tipo III).",
      source: "Ross 8e, cap. 10 (p. 307)",
    },
    {
      id: "san-q8",
      subject: "fisiologia",
      level: "repaso",
      q: "¿Qué vitamina es necesaria para la carboxilación de los factores II, VII, IX y X de la coagulación?",
      options: ["Vitamina C", "Folato (B9)", "Tiamina (B1)", "Vitamina K"],
      answer: 3,
      explanation:
        "La vitamina K es cofactor de la gamma-carboxilación de los factores II, VII, IX y X y de las proteínas C y S, paso necesario para que se unan al calcio y a los fosfolípidos de la membrana plaquetaria. La warfarina inhibe la vitamina K epóxido reductasa.",
      simple: "«1972»: II, VII, IX y X dependen de vitamina K.",
      why: "Explica el efecto de la warfarina, la vitamina K en el recién nacido y el sangrado del déficit de vitamina K.",
      trap: "El factor VIII (hemofilia A) y el factor de von Willebrand NO dependen de la vitamina K. La vitamina K no actúa sobre las plaquetas.",
      source: "Guyton 12e, unidad VI",
    },
    {
      id: "san-q9",
      subject: "fisiologia",
      level: "examen",
      q: "El linfocito T citotóxico (CD8+) reconoce péptidos antigénicos presentados por:",
      options: ["MHC clase II", "CD4", "MHC clase I", "CD3"],
      answer: 2,
      explanation:
        "El T citotóxico CD8 reconoce el antígeno en MHC clase I, presente en todas las células nucleadas; así vigila células infectadas por virus o tumorales. El T CD4 reconoce MHC clase II de células presentadoras profesionales.",
      simple: "MHC I va con CD8: «1 × 8 = 8». MHC II va con CD4.",
      why: "El mecanismo de restricción por MHC explica el reconocimiento de lo propio y por qué los tumores que pierden MHC I escapan a veces del CD8 y son atacados por células NK.",
      trap: "CD4 y CD3 no son moléculas presentadoras de antígeno: CD4 es el correceptor del T helper y CD3 forma parte del complejo receptor. MHC II está en dendríticas, macrófagos y B, no en todas las células.",
      source: "Ross 8e, cap. 14 (p. 489)",
    },
    {
      id: "san-q10",
      subject: "fisiologia",
      level: "examen",
      q: "¿Qué moléculas actúan como principales opsoninas para que el fagocito reconozca y engulla bacterias?",
      options: [
        "IgG y C3b",
        "IgM pentamérica aislada",
        "Histamina y leucotrienos",
        "Selectinas e integrinas",
      ],
      answer: 0,
      explanation:
        "La IgG recubre la bacteria y se une a receptores Fc del fagocito; el C3b del complemento se une a receptores de complemento. Ambos marcan al microbio para su fagocitosis (opsonización). Las selectinas e integrinas median la adhesión del leucocito al endotelio.",
      simple:
        "Opsonizar = ponerle salsa al microbio para que el fagocito se lo coma: IgG y C3b son la salsa.",
      why: "Las bacterias encapsuladas (neumococo, Haemophilus) resisten sin opsonización; por eso los asplénicos y los pacientes con déficit de complemento se infectan con ellas.",
      trap: "La IgM es buena activando el complemento clásico y aglutinando, pero no es la opsonina clásica. La histamina y los leucotrienos son mediadores inflamatorios, no opsoninas.",
      source: "Guyton 12e, unidad VI",
    },
    {
      id: "san-q11",
      subject: "anatomia",
      level: "repaso",
      q: "¿Qué conducto linfático drena la linfa de ambos miembros inferiores, el abdomen y el lado izquierdo de tórax, cabeza y miembro superior?",
      options: [
        "Conducto linfático derecho",
        "Vena ácigos",
        "Conducto torácico",
        "Seno esplénico",
      ],
      answer: 2,
      explanation:
        "El conducto torácico recoge la linfa de las tres cuartas partes inferiores del cuerpo y del lado izquierdo de cabeza, cuello, tórax y miembro superior; desemboca en el ángulo yugulosubclavio izquierdo. El conducto linfático derecho drena solo el cuadrante superior derecho.",
      simple:
        "El conducto torácico es el «río» linfático grande: drena casi todo el cuerpo; el derecho es el arroyo pequeño del cuadrante superior derecho.",
      why: "El conducto torácico explica la metástasis del cáncer gástrico al ganglio de Virchow (supraclavicular izquierdo) y la linfa quilosa en el tórax.",
      trap: "La vena ácigos es una vena del tórax, no un conducto linfático. El conducto torácico NO drena el miembro superior derecho ni la mitad derecha de la cabeza.",
      source: "Ross 8e, cap. 14 (p. 489)",
    },
    {
      id: "san-q12",
      subject: "anatomia",
      level: "repaso",
      q: "En el bazo, ¿qué región contiene los linfocitos organizados alrededor de las arteriolas centrales?",
      options: [
        "Pulpa roja",
        "Seno esplénico",
        "Cápsula fibrosa",
        "Pulpa blanca",
      ],
      answer: 3,
      explanation:
        "La pulpa blanca es tejido linfoide asociado a arteriolas: el manguito periarteriolar de linfocitos T y los folículos con linfocitos B. La pulpa roja, en cambio, contiene sinusoides y cordones de Billroth con macrófagos que filtran la sangre y destruyen eritrocitos envejecidos.",
      simple:
        "Blanca = inmunidad (linfocitos alrededor de la arteria); roja = filtro de sangre.",
      why: "La esplenectomía elimina la pulpa blanca y roja: hay riesgo de sepsis por bacterias encapsuladas y trombocitosis reactiva moderada.",
      trap: "No confundas pulpa blanca con pulpa roja: la roja es la que elimina eritrocitos; la blanca es el «cuartel» de linfocitos.",
      source: "Ross 8e, cap. 14 (p. 489)",
    },
    {
      id: "san-q13",
      subject: "clinica",
      level: "clinico",
      q: "Una mujer de 28 años consulta por fatiga y palidez. El hemograma muestra hemoglobina de 9.5 g/dL, VCM de 72 fL y ferritina sérica baja. ¿Cuál es el diagnóstico más probable?",
      options: [
        "Anemia megaloblástica por déficit de vitamina B12",
        "Anemia por deficiencia de hierro",
        "Anemia hemolítica autoinmune",
        "Aplasia medular",
      ],
      answer: 1,
      explanation:
        "El VCM bajo (microcitosis) con ferritina baja es la firma de la anemia ferropénica: sin hierro no se sintetiza hemo y los eritrocitos quedan pequeños e hipocrómicos. La megaloblástica es macrocítica, la hemolítica suele ser normocítica con reticulocitos altos y la aplasia da pancitopenia con reticulocitos bajos.",
      simple:
        "VCM bajo + ferritina baja = falta de hierro. Es la anemia más frecuente del mundo.",
      why: "La causa más común es la pérdida crónica de sangre (menstrual o digestiva); en un adulto mayor obliga a descartar sangrado oculto del tubo digestivo.",
      trap: "La anemia de enfermedad crónica también es microcítica, pero la ferritina está normal o alta y el hierro sérico bajo. En la talasemia la ferritina es normal y hay muchos glóbulos rojos para el grado de anemia.",
      source: "Ross 8e, cap. 10 (p. 307)",
    },
    {
      id: "san-q14",
      subject: "clinica",
      level: "clinico",
      q: "¿Qué vías de la coagulación explora el tiempo de protrombina (TP)?",
      options: [
        "Solo la vía intrínseca",
        "La vía extrínseca y la vía común",
        "Solo la vía común",
        "La fibrinólisis",
      ],
      answer: 1,
      explanation:
        "El TP mide el tiempo en formar fibrina cuando la coagulación se inicia por el factor tisular (III) más el factor VII: es decir, la vía extrínseca y luego la vía común (X, V, II, I). El TPTa explora la vía intrínseca y la común.",
      simple: "TP = «TP para lo Tisular» (extrínseca). TPTa = intrínseca.",
      why: "La warfarina alarga el TP (y el INR) porque bloquea los factores dependientes de vitamina K; la heparina no fraccionada alarga el TPTa.",
      trap: "El TP no mide solo la vía común: también la extrínseca. Y un TP alargado con TPTa normal sugiere déficit de factor VII o inicio de warfarina.",
      source: "Guyton 12e, unidad VI",
    },
    {
      id: "san-q15",
      subject: "clinica",
      level: "clinico",
      q: "Un niño de 6 años presenta petequias y moretones generalizados dos semanas después de una infección viral. Tiene plaquetas de 15 000/µL con leucocitos y hemoglobina normales y tiempos de coagulación normales. ¿Cuál es el diagnóstico más probable?",
      options: [
        "Trombocitopenia inmune (PTI)",
        "Coagulación intravascular diseminada (CID)",
        "Hemofilia A",
        "Enfermedad de von Willebrand",
      ],
      answer: 0,
      explanation:
        "La PTI es una trombocitopenia aislada por autoanticuerpos contra plaquetas, frecuente tras una infección viral en niños; el resto del hemograma y la coagulación son normales y el paciente está estable. La CID trastorna la coagulación con TP y TPTa alargados, fibrinógeno bajo y dímero D alto; las otras dos son trastornos de la coagulación con plaquetas normales.",
      simple:
        "Solo bajan las plaquetas, el paciente está bien y la coagulación es normal: piensa en PTI.",
      why: "La mayoría de los niños con PTI se recupera sin tratamiento; solo los sangrados significativos reciben inmunoglobulina o corticoide.",
      trap: "La hemofilia A da hemartrosis y sangrado profundo con plaquetas normales y TPTa alargado. En la CID el paciente está grave y la coagulación está alterada.",
      source: "Guyton 12e, unidad VI",
    },
    {
      id: "san-q16",
      subject: "histologia",
      level: "examen",
      q: "¿Cuál es la célula presentadora de antígeno más potente para activar linfocitos T vírgenes?",
      options: ["Neutrófilo", "Eritrocito", "Célula dendrítica", "Plaqueta"],
      answer: 2,
      explanation:
        "La célula dendrítica captura antígeno en los tejidos, migra al ganglio linfático y lo presenta en MHC I y II junto con moléculas coestimuladoras, lo que la convierte en la presentadora más potente de linfocitos T vírgenes. Macrófagos y linfocitos B también presentan antígeno, pero a T ya activados.",
      simple:
        "La dendrítica es la maestra que toma la muestra y se la enseña al alumno (linfocito T virgen).",
      why: "Las vacunas funcionan explotando las células dendríticas para activar la respuesta adaptativa y dejar memoria.",
      trap: "El neutrófilo es fagocito pero no presenta antígeno eficientemente; el eritrocito no tiene núcleo y la plaqueta es un fragmento celular.",
      source: "Ross 8e, cap. 14 (p. 489)",
    },
  ],
  flashcards: [
    {
      id: "san-f7",
      subject: "fisiologia",
      front: "Factores de coagulación dependientes de vitamina K",
      back: "II, VII, IX y X, más proteínas C y S. La warfarina los antagoniza.",
      detail:
        "Se miden con TP (extrínseca y común) y TPTa (intrínseca y común).",
      source: "Guyton 12e, unidad VI",
    },
    {
      id: "san-f8",
      subject: "fisiologia",
      front:
        "Vía extrínseca vs intrínseca de la coagulación: inicio y prueba que la explora",
      back: "Extrínseca: factor tisular (III) + VII; se explora con TP. Intrínseca: XII, XI, IX y VIII; se explora con TPTa. Común: X, V, II, I.",
      detail:
        "La vitamina K actúa sobre II, VII, IX, X; el factor VIII no depende de ella.",
      source: "Guyton 12e, unidad VI",
    },
    {
      id: "san-f9",
      subject: "histologia",
      front: "Leucocitos: proporción aproximada en sangre periférica",
      back: "Neutrófilos 60–70 %, linfocitos 20–30 %, monocitos 2–8 %, eosinófilos 1–4 %, basófilos 0.5–1 %.",
      detail:
        "El neutrófilo es el primero en llegar a la infección bacteriana; el basófilo el más escaso.",
      source: "Ross 8e, cap. 10 (p. 307)",
    },
    {
      id: "san-f10",
      subject: "histologia",
      front:
        "MHC clase I y clase II: dónde están y con qué linfocito T interactúan",
      back: "MHC I: todas las células nucleadas, presenta a CD8 citotóxico. MHC II: células presentadoras profesionales (dendríticas, macrófagos, B), presenta a CD4 colaborador.",
      detail: "Regla: MHC I con CD8 («1 × 8 = 8»); MHC II con CD4.",
      source: "Ross 8e, cap. 14 (p. 489)",
    },
    {
      id: "san-f11",
      subject: "anatomia",
      front: "Conducto torácico: qué drena y dónde desemboca",
      back: "Drena ambos miembros inferiores, abdomen, hemitórax y hemicabeza izquierdos y miembro superior izquierdo (3/4 del cuerpo); desemboca en el ángulo yugulosubclavio izquierdo.",
      detail:
        "Nace de la cisterna del quilo, que recibe los quilomicrones del intestino.",
      source: "Ross 8e, cap. 14 (p. 489)",
    },
    {
      id: "san-f12",
      subject: "clinica",
      front: "Anemia microcítica vs macrocítica: causas principales",
      back: "Microcítica: ferropenia, talasemia, anemia de enfermedad crónica. Macrocítica: déficit de B12 o folato, alcohol, hipotiroidismo, fármacos.",
      detail:
        "La ferritina baja confirma ferropenia; los neutrófilos hipersegmentados sugieren déficit de B12/folato.",
      source: "Ross 8e, cap. 10 (p. 307)",
    },
  ],
};
