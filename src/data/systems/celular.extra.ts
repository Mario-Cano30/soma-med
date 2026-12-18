import type { SystemExtra } from "./merge";

export const celularExtra: SystemExtra = {
  guide: {
    title: "Guía de estudio: célula y tejidos básicos",
    what: "La célula es la unidad estructural y funcional del cuerpo. Sus organelos membranosos (retículo, Golgi, mitocondrias, lisosomas) y no membranosos (ribosomas, citoesqueleto, centriolos, proteasomas) cooperan para producir energía, fabricar proteínas y reciclarse. Cuatro tejidos básicos —epitelial, conjuntivo, muscular y nervioso— se combinan para formar todos los órganos.",
    why: "Casi todo lo que estudiarás después (inflamación, cicatrización, neoplasias, mecanismo de fármacos) es biología celular aplicada: si entiendes la membrana, los organelos y el ciclo celular, entenderás por qué un tejido se ve como se ve y por qué enferma.",
    how: "El núcleo guarda el ADN y transcribe ARN; el retículo rugoso y el aparato de Golgi fabrican, modifican y exportan proteínas; las mitocondrias generan ATP por fosforilación oxidativa; los lisosomas degradan con enzimas ácidas; el citoesqueleto mantiene la forma y transporta vesículas. Los epitelios se clasifican por número de capas y forma de la célula superficial; el tejido conjuntivo se reconoce por su matriz extracelular; el muscular por sus filamentos contráctiles, y el nervioso por sus prolongaciones y sinapsis.",
    traps:
      "Confundir el ribosoma (no membranoso) con el retículo rugoso; creer que el aparato de Golgi sintetiza proteínas (solo las modifica y clasifica); pensar que la difusión facilitada gasta ATP (solo lo hace el transporte activo); olvidar que la hematoxilina tiñe estructuras ácidas (núcleos) y la eosina las básicas (citoplasma, colágeno).",
    keyRule:
      "Núcleo = basófilo (azul-morado, hematoxilina); citoplasma y colágeno = acidófilos (rosa, eosina). PAS resalta carbohidratos y membranas basales.",
    clinical:
      "El daño celular irreversible (membrana rota y mitocondria incapaz de producir ATP) conduce a necrosis; la apoptosis, en cambio, es una muerte programada sin inflamación. La inmunohistoquímica con citoqueratinas confirma origen epitelial en tumores indiferenciados.",
  },
  physiology:
    "La célula como máquina de compartimentos (Guyton, unidades I–II). La membrana plasmática es una bicapa lipídica selectivamente permeable: gases y moléculas liposolubles la cruzan por difusión simple, mientras iones y moléculas polares necesitan canales o transportadores. La bomba Na⁺/K⁺ ATPasa (3 Na⁺ fuera por 2 K⁺ dentro y 1 ATP) mantiene bajas concentraciones de Na⁺ y altas de K⁺ en el citosol, y crea el gradiente electroquímico que sostiene el potencial de membrana en reposo (≈ −70 a −90 mV) y los transportes activos secundarios, como el cotransporte de glucosa con sodio (SGLT).\n\nLa energía celular se produce en la mitocondria: la glucólisis en el citosol rinde 2 ATP por glucosa y el ciclo de Krebs y la fosforilación oxidativa en la membrana mitocondrial interna completan hasta unas 30–32 ATP por glucosa en condiciones aerobias. El retículo endoplásmico liso participa en la síntesis de lípidos, esteroides y detoxificación de fármacos (citocromo P450), y en el músculo almacena calcio. El ciclo celular (G1–S–G2–M) tiene puntos de control; su pérdida (por ejemplo, por fallo de p53) favorece la proliferación tumoral.",
  mnemonics: [
    {
      title: "Los cuatro tejidos básicos",
      code: "E-C-M-N · «El Cuerpo Mueve Neuronas»",
      detail:
        "Epitelial (cubre), Conjuntivo (sostiene), Muscular (contrae) y Nervioso (conduce).",
    },
    {
      title: "Organelos no membranosos",
      code: "Ribo-Cito-Centri-Protea",
      detail:
        "Ribosomas, CITOesqueleto, centriolos y proteasomas son los únicos organelos sin membrana. Todo lo demás (RER, REL, Golgi, mitocondrias, lisosomas, peroxisomas) es membranoso.",
    },
    {
      title: "Bomba Na⁺/K⁺",
      code: "3 · 2 · 1",
      detail:
        "Saca 3 Na⁺, mete 2 K⁺ y gasta 1 ATP. Es antiporte (los iones van en direcciones opuestas).",
    },
    {
      title: "Tinciones",
      code: "«Hema es ácida para lo ácido»",
      detail:
        "La hematoxilina (básica) tiñe estructuras ácidas: núcleos y ribosomas. La eosina (ácida) tiñe estructuras básicas: citoplasma y colágeno. PAS = carbohidratos (magenta).",
    },
  ],
  anatomia: [
    {
      term: "Posición anatómica y planos de referencia",
      essential:
        "La posición anatómica es de pie, mirada al frente, brazos extendidos con palmas hacia delante y piernas juntas. Los planos sagital, coronal y transversal dividen el cuerpo y dan sentido a términos como medial, lateral, proximal y distal.",
      detail:
        "El plano sagital (mediano) separa derecha e izquierda; el coronal, anterior y posterior; el transversal, superior e inferior. En el pie, «dorsal» es el dorso y «plantar» la planta; en la mano, palmar y dorsal.",
      why: "Sin un lenguaje común de posición y dirección no se pueden describir cortes histológicos, imágenes ni lesiones sin ambigüedad.",
      how: "Cualquier estructura se localiza respecto a tres ejes: craneocaudal (superior–inferior), anteroposterior (ventral–dorsal) y mediolateral (interno–externo).",
      trap: "En los miembros, «proximal» y «distal» se miden desde la raíz del miembro; en el antebrazo y la pierna, «anterior» equivale a ventral y «posterior» a dorsal, aunque el pie esté girado.",
      source: "Moore 9e, cap. 1 (p. 88)",
    },
  ],
  histologia: [
    {
      term: "Ciclo celular y mitosis",
      essential:
        "El ciclo celular tiene cuatro fases: G1 (crecimiento), S (replicación del ADN), G2 (preparación) y M (mitosis y citocinesis). Las células que no se dividen salen del ciclo hacia G0.",
      detail:
        "En la mitosis, cromatina se condensa en cromosomas, el huso los alinea en la placa metafísica y los separa a polos opuestos; la citocinesis se completa con un anillo de actina y miosina. Las células lábiles (epitelios, médula ósea) se renuevan de forma continua; las estables (hígado) pueden entrar en ciclo; las permanentes (neuronas, miocitos cardíacos) casi no se multiplican.",
      why: "La mayoría de los fármacos antineoplásicos actúan sobre células que se dividen mucho: epitelios, médula ósea y tumores. Entender el ciclo explica tanto la quimioterapia como sus efectos adversos.",
      how: "Ciclinas y quinasas dependientes de ciclinas (CDK) impulsan la transición G1→S y G2→M; puntos de control (p. ej., p53 en G1) detienen el ciclo si hay daño en el ADN y activan reparación o apoptosis.",
      trap: "No confundas meiosis con mitosis: la meiosis ocurre solo en células germinales, produce cuatro células haploides y reduce los cromosomas a la mitad.",
      source: "Ross 8e, cap. 3 (p. 99)",
    },
  ],
  fisiologia: [
    {
      term: "Difusión simple, facilitada y transporte activo",
      essential:
        "La difusión simple ocurre a través de la bicapa; la facilitada usa un canal o transportador sin gastar ATP; el transporte activo mueve solutos contra su gradiente y consume energía.",
      detail:
        "Los canales de potasio, sodio y calcio son selectivos y pueden abrirse por voltaje, ligando o estiramiento. El transporte activo primario gasta ATP directamente (bomba Na⁺/K⁺, Ca²⁺ ATPasa, H⁺/K⁺ gástrica); el secundario aprovecha el gradiente de sodio creado por la bomba (SGLT1, intercambiador Na⁺/Ca²⁺).",
      why: "Casi todos los fármacos que actúan sobre canales o bombas (anestésicos locales, bloqueadores de canal de calcio, omeprazol, digitálicos) dependen de estos mecanismos.",
      how: "La velocidad de difusión neta depende de la diferencia de concentración y de la diferencia de potencial eléctrico (gradiente electroquímico) y sigue la ley de Fick cuando no hay saturación. Los canales y transportadores se saturan (Vmáx) y son específicos.",
      trap: "La difusión facilitada usa proteína y por eso se confunde con transporte activo: la diferencia es que no gasta ATP y se mueve a favor del gradiente.",
      source: "Guyton 12e, cap. 4",
    },
  ],
  clinical: [
    "La apoptosis es activa y selectiva (caspasas, cuerpos apoptóticos, sin inflamación); la necrosis es pasiva, inflamatoria y deja la zona con contorno conservado o destruido según el tipo.",
    "La metaplasia puede ser adaptativa pero también precursora de neoplasia: el epitelio respiratorio escamoso de un fumador es más resistente, pero pierde cilios y es más vulnerable al carcinoma.",
  ],
  questions: [
    {
      id: "cel-q7",
      subject: "histologia",
      level: "repaso",
      q: "¿Qué organelo recibe proteínas del retículo endoplásmico rugoso, las glucosila y las clasifica para su secreción o destino final?",
      options: ["Lisosoma", "Peroxisoma", "Aparato de Golgi", "Proteasoma"],
      answer: 2,
      explanation:
        "El aparato de Golgi modifica (glucosilación, fosforilación) y clasifica las proteínas que llegan del RER en vesículas de transporte, y las envía a la membrana, a los lisosomas o al exterior.",
      simple:
        "El Golgi es la oficina de correos de la célula: recibe los paquetes del retículo, los etiqueta y decide a dónde van.",
      why: "Los lisosomas y la membrana dependen del Golgi para recibir proteínas correctamente dirigidas.",
      trap: "El Golgi no sintetiza proteínas: eso lo hace el retículo rugoso. El Golgi las modifica y distribuye.",
      source: "Ross 8e, cap. 2 (p. 45)",
    },
    {
      id: "cel-q8",
      subject: "histologia",
      level: "repaso",
      q: "En una micrografía electrónica de transmisión, la membrana plasmática se reconoce como una unidad trilaminar de aproximadamente 7.5 nm. ¿Cómo se describe esa imagen?",
      options: [
        "Una sola línea densa de 2.5 nm",
        "Dos líneas densas separadas por un espacio lúcido central",
        "Tres líneas densas con dos espacios lúcidos",
        "Un espacio lúcido entre dos capas de glucocáliz",
      ],
      answer: 1,
      explanation:
        "La bicapa lipídica se ve como dos líneas densas (osmiófilas) de 2.5 nm, que corresponden a las cabezas polares de los fosfolípidos, separadas por una línea lúcida de 2.5 nm con las colas hidrofóbicas.",
      simple:
        "Al microscopio electrónico la membrana se ve como un sándwich: denso–claro–denso de 7.5 nm en total.",
      trap: "Son dos líneas densas, no tres: las tres capas corresponden a las cabezas de ambas caras y al centro graso.",
      source: "Ross 8e, cap. 2 (p. 45)",
    },
    {
      id: "cel-q9",
      subject: "fisiologia",
      level: "examen",
      q: "¿Qué característica distingue a la difusión facilitada del transporte activo primario?",
      options: [
        "La difusión facilitada ocurre contra el gradiente de concentración.",
        "La difusión facilitada solo transporta gases disueltos.",
        "El transporte activo primario no requiere proteínas de membrana.",
        "La difusión facilitada usa una proteína transportadora, no gasta ATP y va a favor del gradiente.",
      ],
      answer: 3,
      explanation:
        "Ambos usan proteínas, pero la difusión facilitada ocurre a favor del gradiente electroquímico y no consume ATP. El transporte activo primario mueve solutos contra el gradiente y gasta ATP directamente (p. ej., la bomba Na⁺/K⁺).",
      simple:
        "Ambos necesitan una puerta; solo el transporte activo paga peaje en ATP y empuja contra la corriente.",
      trap: "«Usa proteína» no es sinónimo de «gasta ATP»: la difusión facilitada también tiene canal o transportador.",
      source: "Guyton 12e, cap. 4",
    },
    {
      id: "cel-q10",
      subject: "histologia",
      level: "repaso",
      q: "¿Qué especialización de la superficie celular aumenta la absorción intestinal sin consumir energía para mover la capa de moco?",
      options: ["Cilios", "Flagelos", "Microvellosidades", "Estereocilios"],
      answer: 2,
      explanation:
        "Las microvellosidades son pliegues del citoplasma sostenidos por fascículos de actina que forman el borde en cepillo; multiplican la superficie de absorción. Los cilios contienen un axonema de microtúbulos y movilizan líquido o moco.",
      simple:
        "Las microvellosidades son pliegues fijos que amplían la superficie como los pliegues de una toalla; los cilios son «pelos» que se mueven.",
      trap: "Los estereocilios son microvellosidades largas e inmóviles (epidídimo, oído interno), no cilios verdaderos.",
      source: "Ross 8e, cap. 5 (p. 133)",
    },
    {
      id: "cel-q11",
      subject: "anatomia",
      level: "repaso",
      q: "¿Qué plano divide el cuerpo en una porción derecha y una izquierda?",
      options: [
        "Plano coronal",
        "Plano transversal",
        "Plano sagital",
        "Plano oblicuo",
      ],
      answer: 2,
      explanation:
        "El plano sagital (o mediano si pasa exactamente por la línea media) divide el cuerpo en derecha e izquierda. El coronal separa anterior de posterior y el transversal, superior de inferior.",
      simple:
        "Sagital = como la cresta del pelo en los Simpson: de adelante hacia atrás, deja derecha e izquierda.",
      trap: "El plano sagital no siempre es el mediano: cualquier corte paralelo a la línea media es sagital (paramediano).",
      source: "Moore 9e, cap. 1 (p. 88)",
    },
    {
      id: "cel-q12",
      subject: "clinica",
      level: "clinico",
      q: "Un paciente tiene metástasis hepáticas de un tumor cuyo origen se desconoce. El patólogo quiere confirmar que el tumor es de origen epitelial. ¿Qué marcador de inmunohistoquímica es el más adecuado?",
      options: [
        "Vimentina",
        "Desmina",
        "Citoqueratinas",
        "CD45 (antígeno leucocitario común)",
      ],
      answer: 2,
      explanation:
        "Las citoqueratinas son filamentos intermedios propios del epitelio; su positividad orienta a carcinoma. La vimentina marca tejidos mesenquimatosos, la desmina músculo y CD45 leucocitos.",
      simple:
        "Cada linaje celular tiene su «uniforme» de filamentos intermedios: citoqueratina = epitelio, vimentina = mesénquima, desmina = músculo.",
      why: "Identificar el origen del tumor cambia el tratamiento y el pronóstico.",
      trap: "El melanoma y algunos sarcomas pueden expresar citoqueratinas de forma aberrante: la IHQ se interpreta con un panel, nunca con un solo marcador.",
      source: "Ross 8e, cap. 1 (p. 18)",
    },
    {
      id: "cel-q13",
      subject: "clinica",
      level: "clinico",
      q: "¿Con qué proceso patológico se asocia clásicamente la necrosis caseosa?",
      options: [
        "Infarto agudo de miocardio",
        "Tuberculosis",
        "Pancreatitis aguda",
        "Gangrena diabética",
      ],
      answer: 1,
      explanation:
        "La necrosis caseosa es típica de la tuberculosis: el tejido adopta un aspecto blanquecino y friable («como queso») por la acción de macrófagos y linfocitos T contra el bacilo. La necrosis coagulativa es propia del infarto de miocardio y la grasa, de la pancreatitis.",
      simple:
        "Cada necrosis tiene su «firma»: coagulativa = infarto; caseosa = tuberculosis; grasa = pancreatitis; licuefactiva = cerebro o absceso.",
      trap: "La necrosis caseosa no es exclusiva de la tuberculosis, pero es la respuesta clásica de examen.",
      source: "Ross 8e, cap. 4 (p. 123)",
    },
    {
      id: "cel-q14",
      subject: "fisiologia",
      level: "examen",
      q: "El potencial de membrana en reposo de una neurona es de aproximadamente −70 mV. ¿Cuál es el principal determinante de ese valor?",
      options: [
        "La permeabilidad al Na⁺ a través de canales de fuga",
        "El bombeo de 3 K⁺ hacia fuera y 2 Na⁺ hacia dentro",
        "La alta permeabilidad al K⁺ a través de canales de fuga y el gradiente mantenido por la bomba Na⁺/K⁺",
        "La entrada de Ca²⁺ por canales dependientes de voltaje",
      ],
      answer: 2,
      explanation:
        "En reposo la membrana es mucho más permeable al K⁺ que al Na⁺: el K⁺ sale por canales de fuga siguiendo su gradiente y deja el interior negativo. La bomba Na⁺/K⁺ mantiene esos gradientes a largo plazo.",
      simple:
        "El K⁺ «se escapa» un poco y deja el interior negativo; la bomba recarga las pilas.",
      trap: "La bomba Na⁺/K⁺ es electrogénica, pero su aporte directo al voltaje en reposo es pequeño comparado con la permeabilidad al K⁺.",
      source: "Guyton 12e, cap. 5",
    },
    {
      id: "cel-q15",
      subject: "histologia",
      level: "repaso",
      q: "¿Qué célula del tejido conjuntivo es la principal productora de fibras de colágeno y de sustancia fundamental?",
      options: ["Macrófago", "Mastocito", "Fibroblasto", "Plasmocito"],
      answer: 2,
      explanation:
        "El fibroblasto sintetiza colágeno, elastina, fibras reticulares, glucosaminoglucanos y glucoproteínas de la matriz. El macrófago fagocita, el mastocito libera histamina y el plasmocito produce anticuerpos.",
      simple:
        "El fibroblasto es la fábrica del tejido conjuntivo; los demás son inquilinos con otras funciones.",
      trap: "El fibroblasto activo tiene RER abundante y se ve más basófilo; el fibrocito quiescente es más delgado y oscuro.",
      source: "Ross 8e, cap. 6 (p. 187)",
    },
    {
      id: "cel-q16",
      subject: "fisiologia",
      level: "examen",
      q: "¿Cuál de las siguientes es una característica de la apoptosis y no de la necrosis?",
      options: [
        "Ruptura de la membrana plasmática con liberación de contenido celular",
        "Encogimiento celular, formación de cuerpos apoptóticos y ausencia de inflamación",
        "Hinchazón de los organelos y lisis celular",
        "Respuesta inflamatoria intensa con neutrófilos",
      ],
      answer: 1,
      explanation:
        "La apoptosis es una muerte celular programada, dependiente de caspasas: la célula se encoge, condensa su cromatina, forma cuerpos apoptóticos que se fagocitan sin derramar contenido y no desencadena inflamación.",
      simple:
        "Apoptosis = la célula se apaga ordenadamente; necrosis = la célula explota y llama a la inflamación.",
      trap: "Ambas pueden coexistir en un mismo tejido; no son excluyentes en la práctica clínica.",
      source: "Ross 8e, cap. 4 (p. 123)",
    },
  ],
  flashcards: [
    {
      id: "cel-f7",
      subject: "histologia",
      front: "Organelos no membranosos de la célula",
      back: "Ribosomas, citoesqueleto, centriolos y proteasomas.",
      detail:
        "No tienen membrana; el resto de organelos (RER, REL, Golgi, mitocondrias, lisosomas, peroxisomas) sí.",
      source: "Ross 8e, cap. 2 (p. 45)",
    },
    {
      id: "cel-f8",
      subject: "histologia",
      front: "¿Cuánto mide la membrana plasmática en MET y cómo se ve?",
      back: "7.5 nm; unidad trilaminar: dos líneas densas de 2.5 nm separadas por un espacio lúcido de 2.5 nm.",
      detail:
        "Las líneas densas corresponden a las cabezas polares de los fosfolípidos teñidas con osmio.",
      source: "Ross 8e, cap. 2 (p. 45)",
    },
    {
      id: "cel-f9",
      subject: "histologia",
      front: "Papel del colesterol en la membrana plasmática",
      back: "Reducir la fluidez y reforzar la barrera impermeable a moléculas hidrosolubles.",
      detail:
        "Se intercala entre los fosfolípidos con su grupo OH hacia las cabezas polares.",
      source: "Ross 8e, cap. 2 (p. 45)",
    },
    {
      id: "cel-f10",
      subject: "fisiologia",
      front: "Diferencias clave entre apoptosis y necrosis",
      back: "Apoptosis: programada, caspadas, sin inflamación, forma cuerpos apoptóticos. Necrosis: pasiva, inflamatoria, con lisis o conservación del contorno.",
      detail:
        "La necrosis coagulativa conserva el contorno celular; la caseosa es típica de tuberculosis.",
      source: "Ross 8e, cap. 4 (p. 123)",
    },
    {
      id: "cel-f11",
      subject: "histologia",
      front: "Componentes de la matriz extracelular del tejido conjuntivo",
      back: "Fibras (colágeno, elastina, reticulares) y sustancia fundamental (glucosaminoglucanos, proteoglucanos, glucoproteínas).",
      detail:
        "El colágeno da resistencia tensil; la elastina, distensión; los proteoglucanos retienen agua.",
      source: "Ross 8e, cap. 6 (p. 187)",
    },
    {
      id: "cel-f12",
      subject: "clinica",
      front: "¿Qué marcador de inmunohistoquímica identifica tejido epitelial?",
      back: "Las citoqueratinas.",
      detail: "Vimentina = mesénquima; desmina = músculo; CD45 = leucocitos.",
      source: "Ross 8e, cap. 1 (p. 18)",
    },
  ],
};
