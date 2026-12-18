import type { Question } from "../types";

/**
 * Preguntas nuevas por sistema (v0.4.1): se suman al banco en src/data/index.ts.
 * Cada una trae la explicación completa en capas para no depender de enhance/.
 */
export const EXTRA_QUESTIONS: Record<string, Question[]> = {
  celular: [
    {
      id: "x-cel-q1",
      subject: "histologia",
      level: "repaso",
      q: "En un corte de tráquea teñido con H&E, ¿qué epitelio reconoces en la superficie de la mucosa?",
      options: [
        "Epitelio plano simple",
        "Epitelio seudoestratificado cilíndrico ciliado con células caliciformes",
        "Epitelio cúbico estratificado",
        "Epitelio plano estratificado queratinizado",
      ],
      answer: 1,
      explanation:
        "La tráquea está revestida por epitelio seudoestratificado cilíndrico ciliado con células caliciformes: los cilios barren el moco que atrapa partículas, y las células basales lo reponen. El plano simple solo recubre alvéolos y endotelios.",
      source: "Ross 8e, cap. 19",
      simple:
        "La tráquea usa un epitelio alto con pelitos (cilios) y células de moco para limpiar el aire que entra.",
      why: "Reconocerlo distingue vía aérea conductora de alvéolo: si ves cilios y moco, estás en tráquea o bronquio, no en el intercambio gaseoso.",
      trap: "El epitelio plano simple es el del alvéolo para difundir; el queratinizado es de la piel. No los confundas con la tráquea.",
      mechanism:
        "Es un epitelio seudoestratificado: todas las células contactan la lámina basal, pero solo las ciliadas y caliciformes llegan a la luz. El aparato mucociliar atrapa y transporta partículas hacia la faringe.",
      whyNot:
        "El plano simple recubre alvéolos y endotelios para difundir gases, no la tráquea. El cúbico estratificado está en conductos sudoríparos. El plano estratificado queratinizado es la epidermis.",
      keyPoint: "Tráquea = seudoestratificado ciliado con caliciformes (escalera mucociliar).",
    },
    {
      id: "x-cel-q2",
      subject: "clinica",
      level: "clinico",
      q: "Un paciente presenta anemia hemolítica con esferocitos en el frotis. ¿Qué estructura del eritrocito está defectuosa con mayor probabilidad?",
      options: [
        "La hemoglobina del grupo hemo",
        "El citoesqueleto de espectrina-anquirina de la membrana",
        "Las enzimas de la glucólisis",
        "El antígeno Rh D",
      ],
      answer: 1,
      explanation:
        "En la esferocitosis hereditaria falla la red de espectrina-anquirina que da forma bicóncava y flexibilidad; el eritrocito se vuelve esférico y rígido y el bazo lo destruye. El antígeno Rh D participa en la enfermedad hemolítica del recién nacido, no en la esferocitosis.",
      source: "Ross 8e, cap. 10 · Guyton 12e, cap. 32",
      simple:
        "El glóbulo rojo pierde el armazón interno que lo mantiene flexible y el bazo lo destruye por esférico y rígido.",
      why: "Explica una anemia hemolítica con esplenomegalia y por qué la esplenectomía puede mejorar la anemia.",
      trap: "La hemólisis por Rh es inmunitaria (anticuerpos anti-D), no un defecto del citoesqueleto. Y los defectos enzimáticos (G6PD) dan otras imágenes en el frotis.",
      mechanism:
        "La espectrina se ancla por anquirina a la proteína banda 3 y por la proteína 4.1 a la actina; ese enrejado mantiene el área de membrana y la deformabilidad para atravesar sinusoides esplénicos. Su pérdida hace que la célula desprenda membrana y se redondee.",
      whyNot:
        "Un defecto del hemo daría anemia con dianocitos o cuerpos de Heinz, no esferocitos. Los defectos glucolíticos causan hemólisis no esferocítica. El Rh D es inmunitario, sin relación con la forma celular.",
      keyPoint: "Esferocitosis hereditaria = espectrina/anquirina defectuosa → esférico rígido → hemólisis esplénica.",
    },
  ],
  musculoesqueletico: [
    {
      id: "x-msk-q1",
      subject: "anatomia",
      level: "repaso",
      q: "¿Qué hueso articula con el acetábulo de la cadera y cómo se llama su cabeza?",
      options: [
        "Húmero; cabeza humeral",
        "Fémur; cabeza femoral",
        "Tibia; cóndilo tibial",
        "Escápula; glenoides",
      ],
      answer: 1,
      explanation:
        "El fémur articula su cabeza con el acetábulo del hueso coxal formando la cadera (enartrosis); su cuello transmite cargas enormes y es sitio frecuente de fractura en osteoporosis. El húmero forma el hombro con la escápula.",
      source: "Moore 9e, cap. 7",
      simple:
        "La cadera es la cabeza redonda del fémur encajada en la cavidad de la pelvis (acetábulo).",
      why: "Esa cabeza femoral se nutre por vasos del cuello: su fractura puede llevarla a necrosis avascular.",
      trap: "El húmero y la escápula forman el hombro, no la cadera. La tibia es la rodilla.",
      mechanism:
        "La cabeza femoral es esférica y se aloja en el acetábulo, cubierto por labrum; la cápsula y los ligamentos iliofemoral, pubofemoral e isquiofemoral estabilizan. Es una articulación de tipo enartrosis que permite rotación amplia.",
      whyNot:
        "El húmero articula con la cavidad glenoidea de la escápula. La tibia con los cóndilos femorales en la rodilla. La escápula no se articula con la cadera.",
      keyPoint: "Cadera = cabeza femoral + acetábulo (enartrosis).",
    },
    {
      id: "x-msk-q2",
      subject: "clinica",
      level: "clinico",
      q: "Un paciente con inmovilización prolongada presenta dolor, rubor y edema unilateral de la pierna. ¿Cuál es la complicación más temida si el trombo se desprende?",
      options: [
        "Síndrome compartimental",
        "Tromboembolismo pulmonar",
        "Fascitis necrosante",
        "Lesión del nervio ciático",
      ],
      answer: 1,
      explanation:
        "La trombosis venosa profunda (tríada de Virchow: estasis, hipercoagulabilidad y lesión endotelial) puede embolizar al pulmón y obstruir la arteria pulmonar, causando disnea súbita, hipoxemia y riesgo de muerte. El síndrome compartimental es por presión en una fascia cerrada, no por trombo venoso.",
      source: "Guyton 12e, cap. 39 · Moore 9e, cap. 7",
      simple:
        "Un coágulo atrapado en la vena de la pierna puede soltarse y viajar al pulmón, tapando la circulación.",
      why: "Es una causa frecuente de muerte evitable en posoperados e inmovilizados: por eso se da profilaxis anticoagulante.",
      trap: "El síndrome compartimental da dolor desproporcionado con estiramiento pasivo, no edema unilateral indoloro. La fascitis necrosante tiene fiebre y toxicidad.",
      mechanism:
        "La inmovilidad estanca la sangre venosa; el trombo en venas profundas de la pierna se lisa o emboliza. Al llegar a la circulación pulmonar, aumenta el espacio muerto y crea cortocircuito: hipoxemia con gradiente alvéolo-arterial elevado.",
      whyNot:
        "El síndrome compartimental resulta de presión tisular elevada tras fractura o hematoma. La fascitis es infecciosa. La lesión ciática es neurológica. Ninguna sigue de un trombo venoso desprendido.",
      keyPoint: "TVP → riesgo de tromboembolismo pulmonar (disnea súbita posoperatoria).",
    },
  ],
  tegumentario: [
    {
      id: "x-teg-q1",
      subject: "histologia",
      level: "repaso",
      q: "¿Qué capa de la epidermis contiene gránulos de queratohialina y es clave en la formación de la barrera impermeable?",
      options: [
        "Estrato basal",
        "Estrato espinoso",
        "Estrato granuloso",
        "Estrato córneo",
      ],
      answer: 2,
      explanation:
        "El estrato granuloso tiene gránulos de queratohialina y cuerpos lamelares ricos en lípidos que sellan el espacio intercelular, formando la barrera impermeable junto con el córneo. El basal es proliferativo y el espinoso de desmosomas.",
      source: "Ross 8e, cap. 15",
      simple:
        "La capa granulosa es la fábrica del sello impermeable de la piel: sus gránulos empaquetan lípidos entre células.",
      why: "Explica por qué enfermedades con defectos del granuloso (como la ictiosis lamelar) cursan con pérdida de barrera y deshidratación.",
      trap: "El córneo es la capa muerta final; el granuloso es el que produce el material sellante. No los inviertas.",
      mechanism:
        "En el granuloso, los queratinocitos acumulan gránulos de queratohialina (precursora de filagrina, que agrega queratina) y secretan cuerpos lamelares (ceramidas, colesterol y ácidos grasos) al espacio intercelular. Al morir, forman corneocitos rodeados por ese mortero lipídico.",
      whyNot:
        "La basal contiene células madre que proliferan. La espinosa aporta desmosomas para cohesión. La córnea es el resultado final, ya sin núcleo ni organelos y sin secreción activa.",
      keyPoint: "Granuloso = queratohialina + cuerpos lamelares (barrera); el córneo es el producto final.",
    },
    {
      id: "x-teg-q2",
      subject: "fisiologia",
      level: "examen",
      q: "Durante la termorregulación, ¿qué respuestas desencadena el simpático cutáneo cuando aumenta la temperatura corporal?",
      options: [
        "Vasoconstricción cutánea y erección del pelo",
        "Vasodilatación cutánea y sudoración ecrina",
        "Aumento del metabolismo basal por escalofríos",
        "Disminución de la frecuencia cardiaca",
      ],
      answer: 1,
      explanation:
        "Con calor, el simpático cutáneo reduce el tono vasoconstrictor (vasodilatación, más pérdida por radiación/convección) y activa las glándulas sudoríparas por acetilcolina para evaporar. Con frío ocurre lo contrario: vasoconstricción, piloerección y escalofríos.",
      source: "Guyton 12e, cap. 74",
      simple:
        "Cuando tienes calor, la piel se relaja (más sangre cerca) y sudas para enfriarte evaporando.",
      why: "Entender el termostato cutáneo explica por qué los anticolinérgicos aumentan el riesgo de golpe de calor.",
      trap: "La vasoconstricción y la piloerección son respuestas al FRÍO, no al calor. Y el escalofrío genera calor por contracción, no ocurre al tener calor.",
      mechanism:
        "El hipotálamo anterior compara la temperatura central con su punto de ajuste: con calor disminuye la descarga vasoconstrictora y el simpático colinérgico estimula las glándulas ecrinas (acetilcolina en M3), cuya evaporación enfría. La vasodilatación lleva calor a la superficie para disiparlo.",
      whyNot:
        "Vasoconstricción y pelo erizado conservan calor: son del frío. Los escalofríos aumentan el metabolismo para producir calor: también del frío. La bradicardia no es la respuesta principal al calor (suele haber taquicardia).",
      keyPoint: "Calor → vasodilatación + sudor (ACh simpática en M3). Frío → vasoconstricción + escalofrío.",
    },
  ],
  "sangre-inmune": [
    {
      id: "x-san-q1",
      subject: "histologia",
      level: "repaso",
      q: "¿Qué elemento formes de la sangre contiene gránulos de histamina, heparina y leucotrienos y participa en la alergia inmediata?",
      options: ["Eritrocito", "Basófilo", "Neutrófilo maduro", "Plaqueta"],
      answer: 1,
      explanation:
        "El basófilo es el granulocito menos frecuente: sus gránulos azul-morados contienen histamina, heparina y leucotrienos, mediadores de la hipersensibilidad inmediata (análogos a los mastocitos tisulares). Las plaquetas tienen gránulos α y δ para coagulación, no IgE.",
      source: "Ross 8e, cap. 10 · Guyton 12e, cap. 34",
      simple:
        "El basófilo es la célula de la alergia en la sangre: al activarse suelta histamina y heparina.",
      why: "Explica la rinitis alérgica y la anafilaxia, donde la histamina aumenta la permeabilidad vascular.",
      trap: "El mastocito es el residente tisular; el basófilo es su equivalente circulante. La histamina no la liberan neutrófilos ni eritrocitos.",
      mechanism:
        "Los basófilos circulantes tienen gránulos con histamina, heparina, proteasas y leucotrienos; con IgE unida a FcεRI se degranulan ante alérgenos, produciendo vasodilatación, broncoconstricción y aumento de permeabilidad capilar.",
      whyNot:
        "El eritrocito transporta gases, sin gránulos de histamina. El neutrófilo fagocita bacterias y tiene otros gránulos. Las plaquetas participan en la hemostasia con gránulos distintos.",
      keyPoint: "Basófilo = primo circulante del mastocito (histamina, heparina, alergia).",
    },
    {
      id: "x-san-q2",
      subject: "clinica",
      level: "clinico",
      q: "Un paciente tiene TP alargado con TPTa normal. ¿Qué déficit de factor es más probable?",
      options: ["Factor VIII", "Factor VII", "Factor IX", "Factor XI"],
      answer: 1,
      explanation:
        "El TP explora la vía extrínseca (factor tisular + VII) y la común; el TPTa la intrínseca. Un TP largo con TPTa normal aislado sugiere déficit de factor VII (o inicio de warfarina, que afecta primero al VII por su vida media corta). Los factores VIII, IX y XI alargan el TPTa.",
      source: "Guyton 12e, cap. 37",
      simple:
        "Si se alarga solo el TP, el sospechoso es el factor VII, el primero que afecta la warfarina.",
      why: "Evita confusiones al interpretar pruebas de coagulación antes de cirugía o con anticoagulación.",
      trap: "Los factores VIII, IX y XI son de la vía intrínseca: alargan el TPTa, no el TP. La hemofilia A (VIII) no da TP largo aislado.",
      mechanism:
        "El TP mide la coagulación iniciada por el factor tisular más el VII. El TPTa, activado por contacto, mide XII, XI, IX, VIII y el sistema de la calicreína. Por eso un déficit aislado del VII solo alarga el TP.",
      whyNot:
        "El VIII y el IX son intrínsecos (hemofilia A y B): TPTa largo. El XI también es intrínseco. Solo el VII pertenece exclusivamente a la rama iniciada por el TP.",
      keyPoint: "TP largo aislado = factor VII (o warfarina temprana). TPTa largo = VIII/IX/XI/XII.",
    },
  ],
  cardiovascular: [
    {
      id: "x-car-q1",
      subject: "fisiologia",
      level: "repaso",
      q: "¿Qué define el gasto cardiaco y cómo se calcula?",
      options: [
        "Volumen de sangre expulsado por minuto; frecuencia cardiaca × volumen sistólico",
        "Presión arterial media × resistencia periférica",
        "Volumen de fin de diástole menos el volumen de fin de sístole",
        "Frecuencia cardiaca dividida entre la resistencia vascular",
      ],
      answer: 0,
      explanation:
        "El gasto cardiaco es el volumen que bombea cada ventrículo por minuto: GC = frecuencia cardiaca × volumen sistólico (≈5 L/min en reposo). La presión arterial media es GC × resistencia periférica, y el volumen sistólico es fin de diástole − fin de sístole, pero eso no es el gasto.",
      source: "Guyton 12e, cap. 9 y 20",
      simple:
        "El gasto cardiaco es cuánta sangre sale del corazón cada minuto: latidos por minuto × lo que sale en cada latido.",
      why: "Es la variable central del choque: si cae, la perfusión tisular se compromete.",
      trap: "La presión no es el gasto: PAM = GC × RPT. No confundas volumen sistólico con gasto.",
      mechanism:
        "GC = FC × VS. El volumen sistólico depende de precarga (Frank-Starling), contractilidad y poscarga. El organismo regula el gasto por el retorno venoso y por reflejos barorreceptores, manteniendo ~5 L/min en reposo y hasta 20–25 L/min en ejercicio intenso.",
      whyNot:
        "PAM × RPT da la presión arterial media, no el gasto. Fin de diástole menos sístole es el volumen sistólico de un latido. FC/RPT no tiene significado fisiológico.",
      keyPoint: "GC = FC × VS (~5 L/min). PAM = GC × RPT.",
    },
    {
      id: "x-car-q2",
      subject: "clinica",
      level: "clinico",
      q: "Un paciente con dolor torácico opresivo y elevación del segmento ST en la cara anterior del ECG. ¿Qué vaso es el más probablemente ocluido?",
      options: [
        "Arteria coronaria derecha",
        "Arteria descendente anterior izquierda",
        "Arteria circunfleja",
        "Arteria renal",
      ],
      answer: 1,
      explanation:
        "La cara anterior (V1–V4) es territorio de la descendente anterior izquierda (rama de la coronaria izquierda). La coronaria derecha da cara inferior (II, III, aVF) y la circunfleja cara lateral (I, aVL, V5–V6). La renal no irriga el corazón.",
      source: "Guyton 12e, cap. 21 · Moore 9e, cap. 1",
      simple:
        "La elevación en las derivaciones de adelante del corazón apunta a la arteria que irriga esa cara: la descendente anterior.",
      why: "Localizar la arteria por el ECG guía la reperfusión urgente y el pronóstico.",
      trap: "La coronaria derecha suele dar infarto inferior (o del ventrículo derecho), no anterior. La circunfleja da lateral.",
      mechanism:
        "El ECG registra la lesión transmural como elevación del ST en las derivaciones que «miran» a esa cara. V1–V4 miran la pared anterior irrigada por la descendente anterior, la arteria más frecuentemente ocluida y crítica para el ápex y el tabique.",
      whyNot:
        "La coronaria derecha corresponde a II, III y aVF (inferior). La circunfleja a I, aVL, V5–V6 (lateral). La arteria renal es del riñón, no del miocardio.",
      keyPoint: "ST elevado en V1–V4 = descendente anterior (cara anterior).",
    },
  ],
  respiratorio: [
    {
      id: "x-res-q1",
      subject: "fisiologia",
      level: "repaso",
      q: "¿Cuál es la fórmula de la capacidad vital y qué mide?",
      options: [
        "Capacidad inspiratoria + volumen residual",
        "Volumen corriente + volumen de reserva inspiratorio + volumen de reserva espiratorio",
        "Volumen residual + volumen de reserva espiratorio",
        "Capacidad pulmonar total − volumen de reserva inspiratorio",
      ],
      answer: 1,
      explanation:
        "La capacidad vital es el máximo aire que se moviliza en una espiración forzada tras inhalar al máximo: CV = VRI + VC + VRE. La capacidad residual funcional es VRE + VR, y la capacidad pulmonar total es CV + VR.",
      source: "Guyton 12e, cap. 38",
      simple:
        "Es el aire máximo que puedes meter y sacar: todo lo que entra forzado más lo que sale forzado.",
      why: "Es la base de la espirometría: distingue patrones obstructivos y restrictivos.",
      trap: "No incluye el volumen residual (ese aire nunca sale). Y no es la capacidad residual funcional.",
      mechanism:
        "CV = VRI + VC + VRE (4–5 L en el adulto). La espirometría la mide directamente; el VR y la TLC requieren pletismografía o dilución. Un cociente VEF1/CV bajo indica obstrucción; una CV reducida con cociente normal indica restricción.",
      whyNot:
        "CI + VR no es una suma estándar de la CV. VR + VRE es la capacidad residual funcional. TLC − VRI no corresponde a la definición.",
      keyPoint: "CV = VRI + VC + VRE (sin el residual). CRF = VRE + VR. TLC = CV + VR.",
    },
    {
      id: "x-res-q2",
      subject: "clinica",
      level: "clinico",
      q: "Niño con dificultad respiratoria, tiraje y sibilancias tras un resfriado. ¿Qué diagnóstico es más probable y qué hallazgo lo apoya?",
      options: [
        "Epiglotitis; babeo y posición en trípode",
        "Bronquiolitis viral; sibilancias y espiración prolongada en menor de 2 años",
        "Neumotórax; timpanismo unilateral",
        "Asma; inicio en adolescencia sin infección previa",
      ],
      answer: 1,
      explanation:
        "La bronquiolitis (VRS la más común) afecta a menores de 2 años tras un catarro, con sibilancias, crepitantes y espiración prolongada por edema y moco en bronquiolos. La epiglotitis cursa con babeo y estridor inspiratorio, y el neumotórax con timpanismo y ausencia de ruidos.",
      source: "Guyton 12e, cap. 42 · Ross 8e, cap. 19",
      simple:
        "En un bebé con catarro y silbidos al respirar, piensa en bronquiolitis: se estrechan los bronquiolos finos.",
      why: "Es la causa más frecuente de hospitalización respiratoria en lactantes: distínguela del asma y de la epiglotitis.",
      trap: "La epiglotitis es grave con babeo y estridor inspiratorio (no sibilancias espiratorias). El asma rara vez se inicia antes de los 2 años tras un catarro.",
      mechanism:
        "El virus (VRS) infecta el epitelio bronquiolar: edema, moco y descamación estrechan la vía aérea pequeña. El calibre bronquiolar al cuadrado en la ley de Poiseuille hace enorme la resistencia: sibilancias espiratorias y atrapamiento aéreo.",
      whyNot:
        "La epiglotitis obstruye la vía aérea superior con estridor inspiratorio y babeo. El neumotórax da hiperresonancia y silencio auscultatorio. El asma de inicio en la adolescencia no es el cuadro típico del lactante.",
      keyPoint: "Lactante + catarro + sibilancias espiratorias = bronquiolitis (VRS).",
    },
  ],
  digestivo: [
    {
      id: "x-dig-q1",
      subject: "fisiologia",
      level: "repaso",
      q: "¿Qué enzima pancreática activa a las demás proenzimas en el duodeno y quién la activa a ella?",
      options: [
        "Pepsina; activada por HCl",
        "Tripsina; activada por la enterocinasa del borde en cepillo",
        "Amilasa; activada por la bilis",
        "Lipasa; activada por sales biliares",
      ],
      answer: 1,
      explanation:
        "La enterocinasa (enteropeptidasa) duodenal convierte el tripsinógeno en tripsina, que activa en cascada a quimotripsinógeno, procarboxipeptidasa y proelastasa. La pepsina es gástrica y las sales biliares emulsionan la grasa, no activan enzimas.",
      source: "Guyton 12e, cap. 63–64",
      simple:
        "En el intestino, la tripsina es la que enciende a las demás enzimas del páncreas, y la enterocinasa la enciende a ella.",
      why: "Es la llave de la digestión proteica: si se activa antes de tiempo dentro del páncreas, causa pancreatitis.",
      trap: "La amilasa y la lipasa actúan sin cascada de activación. La pepsina es gástrica, activada por el ácido.",
      mechanism:
        "El páncreas secreta cimógenos inactivos; en el duodeno la enteropeptidasa del borde en cepillo hidroliza el tripsinógeno a tripsina, que a su vez activa a los demás cimógenos. Los inhibidores pancreáticos de tripsina protegen la glándula.",
      whyNot:
        "La pepsina se activa por HCl en el estómago. La amilasa y la lipasa se secretan activas y no forman cascada. Las sales biliares emulsionan lípidos, no activan proenzimas.",
      keyPoint: "Enterocinasa → tripsina → activa a todas las demás proenzimas pancreáticas.",
    },
    {
      id: "x-dig-q2",
      subject: "clinica",
      level: "clinico",
      q: "Paciente con ictericia, coluria y acolia, dolor en hipocondrio derecho y vesícula distendida palpable sin peritonitis. ¿Cuál es el diagnóstico más probable?",
      options: [
        "Hepatitis viral aguda",
        "Obstrucción biliar extrahepática (p. ej., cálculo en el colédoco)",
        "Cirrosis descompensada",
        "Hemólisis intravascular",
      ],
      answer: 1,
      explanation:
        "Coluria y acolia indican que la bilirrubina conjugada no llega al intestino: obstrucción extrahepática. En la hepatitis hay ictericia con orina oscura pero heces no necesariamente acólicas y transaminasas muy altas; la hemólisis eleva la no conjugada, sin coluria.",
      source: "Guyton 12e, cap. 70 · Moore 9e, cap. 5",
      simple:
        "Si la bilis no puede salir al intestino, se desvía a la orina (oscura) y se queda sin color en las heces (acolia): hay un tapón en el conducto.",
      why: "Separa ictericia obstructiva de hepática y hemolítica con datos simples, y orienta a colangiopancreatografía urgente si hay colangitis.",
      trap: "La hemólisis da bilirrubina NO conjugada sin coluria. La hepatitis aguda rara vez produce acolia completa persistente con vesícula palpable.",
      mechanism:
        "La obstrucción del colédoco impide que la bilirrubina conjugada alcance el duodeno: se reabsorbe a la sangre (hiperbilirrubinemia directa), se filtra por el riñón (coluria) y las heces pierden su pigmento (acolia). La vesícula distendida palpable (signo de Courvoisier) sugiere obstrucción distal sin enfermedad vesicular previa.",
      whyNot:
        "La hepatitis inflama hepatocitos: transaminasas altas y patrón mixto. La cirrosis da signos de hipertensión portal y no necesariamente acolia. La hemólisis eleva la no conjugada (orina clara, esplenomegalia).",
      keyPoint: "Coluria + acolia + ictericia = obstrucción biliar (bilirrubina conjugada no llega al intestino).",
    },
  ],
  urinario: [
    {
      id: "x-uri-q1",
      subject: "fisiologia",
      level: "repaso",
      q: "¿Qué segmento de la nefrona reabsorbe la mayor parte del filtrado de forma isotónica?",
      options: [
        "Túbulo contorneado proximal",
        "Rama ascendente del asa de Henle",
        "Conducto colector",
        "Túbulo contorneado distal",
      ],
      answer: 0,
      explanation:
        "El túbulo contorneado proximal reabsorbe ~65% del ultrafiltrado, casi toda la glucosa y aminoácidos, con Na+/K+-ATPasa y acuaporina-1: la reabsorción es isotónica (agua y solutos juntos). La rama ascendente reabsorbe sal SIN agua (diluye) y el colector ajusta agua y electrolitos finamente.",
      source: "Guyton 12e, cap. 28",
      simple:
        "El túbulo proximal recupera dos tercios de todo lo que se filtró, con agua incluida.",
      why: "Su saturación explica la glucosuria de la diabetes (umbral renal) y su fragilidad en la necrosis tubular aguda.",
      trap: "La rama ascendente es impermeable al agua: no reabsorbe isotónicamente, diluye. El colector solo ajusta una fracción.",
      mechanism:
        "En el proximal, la bomba Na+/K+-ATPasa basolateral crea el gradiente de Na+ que mueve glucosa (SGLT), aminoácidos y bicarbonato, mientras AQP1 permite que el agua siga osmóticamente. Resultado: el mismo volumen proporcional de solutos sale sin cambiar la osmolaridad del túbulo.",
      whyNot:
        "La rama ascendente reabsorbe NaCl sin agua (segmento diluyente). El colector reabsorbe agua regulada por ADH y secreta K+/H+. El distal reabsorbe ~5–10% ajustado por aldosterona.",
      keyPoint: "Proximal = 65% isotónico (y 100% de glucosa). Ascendente = diluye. Colector = ajuste fino.",
    },
    {
      id: "x-uri-q2",
      subject: "clinica",
      level: "clinico",
      q: "Mujer joven con disuria, polaquiuria y urgencia miccional, sin fiebre ni dolor lumbar. ¿Cuál es el diagnóstico más probable?",
      options: [
        "Pielonefritis aguda",
        "Cistitis aguda (infección urinaria baja)",
        "Cólico renal por litiasis",
        "Síndrome nefrótico",
      ],
      answer: 1,
      explanation:
        "Disuria, polaquiuria y urgencia sin fiebre ni dolor lumbar ni escalofríos = cistitis, la infección urinaria baja (E. coli el agente más común). La fiebre con dolor en flanco y puñopercusión dolorosa orienta a pielonefritis; el cólico renal da dolor tipo cólico irradiado, no disuria predominante.",
      source: "Ross 8e, cap. 20 · Guyton 12e, cap. 31",
      simple:
        "Ardor al orinar y ganas frecuentes sin fiebre: la infección está en la vejiga, no en el riñón.",
      why: "Distingue infección baja (manejo sencillo) de alta (riesgo de sepsis, requiere más estudio) en un motivo de consulta muy frecuente.",
      trap: "La fiebre o el dolor lumbar cambian el diagnóstico a pielonefritis. El síndrome nefrótico da edema y proteinuria, no disuria.",
      mechanism:
        "La uretra femenina corta facilita que bacterias perineales (E. coli) asciendan a la vejiga, donde inflaman el urotelio y generan disuria y urgencia (irritación de receptores). Si la infección sube por el uréter al parénquima renal, aparecen fiebre y dolor en flanco (pielonefritis).",
      whyNot:
        "La pielonefritis exige fiebre, escalofríos y dolor en flanco con puñopercusión positiva. El cólico renal duele por obstrucción, no da polaquiuria con disuria leve. El nefrótico cursa con edema y proteinuria.",
      keyPoint: "Disuria + urgencia sin fiebre = cistitis; con fiebre + dolor lumbar = pielonefritis.",
    },
  ],
  nervioso: [
    {
      id: "x-ner-q1",
      subject: "histologia",
      level: "repaso",
      q: "¿Qué célula glial forma la mielina en el sistema nervioso central y cuál en el periférico?",
      options: [
        "Oligodendrocito en el SNC; célula de Schwann en el SNP",
        "Astrocito en el SNC; oligodendrocito en el SNP",
        "Microglía en el SNC; ependimocito en el SNP",
        "Célula de Schwann en el SNC; oligodendrocito en el SNP",
      ],
      answer: 0,
      explanation:
        "En el SNC el oligodendrocito mieliniza varios axones a la vez; en el SNP la célula de Schwann envuelve un solo axón y guía la regeneración. Los astrocitos sostienen y forman la barrera hematoencefálica, y la microglía es fagocítica.",
      source: "Ross 8e, cap. 12 · Guyton 12e, cap. 46",
      simple:
        "En el cerebro la mielina la hace el oligodendrocito; en los nervios del cuerpo, la célula de Schwann.",
      why: "Explica por qué el SNC regenera mal (inhibidores en la mielina central y cicatriz glial) y por qué la esclerosis múltiple ataca la mielina central.",
      trap: "Invertirlas es el error clásico. Y los astrocitos no mielinizan: sostienen.",
      mechanism:
        "El oligodendrocito extiende prolongaciones que envuelven segmentos de varios axones, formando mielina en el SNC; en el SNP, cada célula de Schwann forma un segmento de un axón y su lámina basal ayuda a la regeneración. La mielina acelera la conducción saltatoria.",
      whyNot:
        "Los astrocitos nutren y forman la barrera hematoencefálica; no mielinizan. La microglía fagocita, los ependimocitos revisten ventrículos. La célula de Schwann es periférica, no central.",
      keyPoint: "Mielina: oligodendrocito (SNC, varios axones) · Schwann (SNP, un axón).",
    },
    {
      id: "x-ner-q2",
      subject: "fisiologia",
      level: "examen",
      q: "¿Qué provoca una lesión del nervio radial distal en el brazo?",
      options: [
        "Mano en garra cubital",
        "Mano caída y pérdida de extensión de muñeca y dedos",
        "Incapacidad para flexionar el codo",
        "Anestesia en el borde cubital del antebrazo",
      ],
      answer: 1,
      explanation:
        "El radial inerva extensores del carpo y dedos y el tríceps: su lesión (frecuente en fractura de húmero) da mano caída (muñeca en flexión) y pérdida de extensión, con parestesias en el dorso de la mano. La garra cubital es del nervio cubital, y la flexión del codo es del musculocutáneo.",
      source: "Moore 9e, cap. 6 · Guyton 12e, cap. 60",
      simple:
        "El nervio radial es el de «levantar» la mano: si se lesiona, la muñeca y los dedos cuelgan.",
      why: "Es la lesión de nervio más común en fracturas de húmero: se explora la extensión de la muñeca antes y después de reducir.",
      trap: "La garra cubital es del cubital; la flexión del codo, del musculocutáneo. El radial no flexiona: extiende.",
      mechanism:
        "El radial (C5–T1) recorre el surco radial del húmero y da ramas a tríceps, braquiorradial y extensores del antebrazo. La lesión interrumpe la extensión de muñeca y dedos: la gravedad deja caer la mano («wrist drop») y se pierde sensibilidad en el dorso radial de la mano.",
      whyNot:
        "La garra cubital corresponde al cubital (dedos 4–5). La flexión del codo es del musculocutáneo (bíceps). El borde cubital del antebrazo es territorio del cutáneo antebraquial medial (cubital), no del radial.",
      keyPoint: "Radial = extensores → mano caída. Cubital = garra. Musculocutáneo = flexión del codo.",
    },
  ],
  endocrino: [
    {
      id: "x-end-q1",
      subject: "fisiologia",
      level: "repaso",
      q: "¿Cómo se regula la secreción de hormona tiroidea (T3/T4)?",
      options: [
        "TRH hipotalámica → TSH hipofisaria → tiroides; T3/T4 frenan por retroalimentación negativa",
        "Solo ACTH estimula la tiroides",
        "La tiroides se regula por calcio",
        "La ADH estimula las células foliculares",
      ],
      answer: 0,
      explanation:
        "El eje es hipotálamo (TRH) → hipófisis (TSH) → tiroides (T3/T4), con retroalimentación negativa de las hormonas sobre TRH y TSH. En el hipotiroidismo primario baja T4 y sube TSH; en el central, T4 baja con TSH normal o baja. ACTH regula la suprarrenal, calcio la paratiroides y ADH el riñón.",
      source: "Guyton 12e, cap. 76–77",
      simple:
        "El cerebro manda (TRH), la hipófisis manda (TSH) y la tiroides produce T3/T4; cuando hay suficiente, frena a los de arriba.",
      why: "Es el eje más preguntado en clínica: interpretar TSH con T4 libre resuelve casi todo el hipo/hipertiroidismo.",
      trap: "ACTH es de la suprarrenal, no de la tiroides. La ADH va al riñón (acuaporinas) y no estimula la tiroides.",
      mechanism:
        "TRH (hipotálamo) → TSH (adenohipófisis) → célula folicular tiroidea: síntesis y liberación de T4 (mayoritaria) y T3 (más activa). T3/T4 se unen a receptores nucleares y frenan TRH y TSH (feedback negativo). El yodo es sustrato indispensable.",
      whyNot:
        "ACTH estimula la corteza suprarrenal (cortisol), no la tiroides. El calcio regula paratiroides y calcitonina. La ADH regula la reabsorción de agua en el conducto colector.",
      keyPoint: "Eje tiroideo: TRH → TSH → T3/T4, con freno de las hormonas sobre los dos primeros.",
    },
    {
      id: "x-end-q2",
      subject: "clinica",
      level: "clinico",
      q: "Paciente con pérdida de peso, temblor, palpitaciones, intolerancia al calor y exoftalmos. TSH suprimida y T4 libre alta. ¿Cuál es el diagnóstico más probable?",
      options: [
        "Hipotiroidismo de Hashimoto",
        "Hipertiroidismo por enfermedad de Graves",
        "Tiroiditis subaguda por virus",
        "Nódulo tiroideo hipofuncionante",
      ],
      answer: 1,
      explanation:
        "El cuadro hipertiroideo con exoftalmos y bocio difuso es la enfermedad de Graves, por anticuerpos estimulantes del receptor de TSH (TSI): TSH suprimida y T4/T3 altas. Hashimoto es lo opuesto (hipotiroidismo, TSH alta). La tiroiditis subaguda da dolor tiroideo y fase de tirotoxicosis breve.",
      source: "Guyton 12e, cap. 77 · Moore 9e, cap. 8",
      simple:
        "Todo acelerado (peso abajo, corazón rápido, calor) + ojos saltones = Graves, tiroides hiperactiva.",
      why: "El exoftalmos es casi exclusivo de Graves y orienta el diagnóstico y el manejo con antitiroideos o radioyodo.",
      trap: "No es Hashimoto (esa es hipotiroidismo con TSH alta). La tiroiditis subaguda duele y suele tener fase hipertiroidea transitoria, sin exoftalmos.",
      mechanism:
        "En Graves, autoanticuerpos contra el receptor de TSH (TSI) lo estimulan como si fuera TSH: hiperplasia folicular, exceso de T3/T4, supresión de TSH. El exoftalmos se debe a la infiltración del tejido orbitario por linfocitos y glucosaminoglucanos (retrobulbar).",
      whyNot:
        "Hashimoto destruye la tiroides: T4 baja y TSH alta, con anticuerpos antiperoxidasa. La tiroiditis subaguda es dolorosa y transitoria. Un nódulo hipofuncionante no da tirotoxicosis difusa con exoftalmos.",
      keyPoint: "Graves = hipertiroidismo + exoftalmos + TSI (TSH suprimida). Hashimoto = lo inverso.",
    },
  ],
  reproductor: [
    {
      id: "x-rep-q1",
      subject: "fisiologia",
      level: "repaso",
      q: "¿Qué hormona hipofisaria induce la ovulación y qué estructura la secreta?",
      options: [
        "FSH, por la adenohipófisis",
        "LH, por la adenohipófisis",
        "Progesterona, por el cuerpo lúteo",
        "hCG, por el trofoblasto",
      ],
      answer: 1,
      explanation:
        "El pico de LH de la adenohipófisis, desencadenado por el estradiol alto, rompe el folículo y libera el ovocito 24–36 h después. La FSH hace crecer el folículo, la progesterona la secreta el cuerpo lúteo y la hCG el trofoblasto embrionario.",
      source: "Guyton 12e, cap. 81",
      simple: "La LH es el disparo que rompe el folículo y suelta el óvulo a mitad del ciclo.",
      why: "Es la base de la detección de ovulación (LH en orina) y de la inducción con gonadotropinas.",
      trap: "La FSH crece el folículo, pero el pico que ovula es de LH. La hCG solo aparece si hay embarazo.",
      mechanism:
        "Los estrógenos del folículo maduro cambian de retroalimentación negativa a positiva sobre GnRH: pico de LH que reanuda la meiosis, luteiniza la granulosa y activa proteasas de la pared folicular. Luego el remanente se vuelve cuerpo lúteo productor de progesterona.",
      whyNot:
        "La FSH estimula el crecimiento folicular, no la ruptura. La progesterona del cuerpo lúteo se produce después de ovular. La hCG solo existe con implantación embrionaria.",
      keyPoint: "Pico de LH → ovulación (24–36 h). FSH = crecimiento folicular.",
    },
    {
      id: "x-rep-q2",
      subject: "clinica",
      level: "clinico",
      q: "Primigesta de 38 semanas con cefalea, visión borrosa y presión arterial 160/110 mmHg. ¿Qué marcador de laboratorio esperas alterado además de la proteinuria?",
      options: [
        "Plaquetas disminuidas y enzimas hepáticas elevadas",
        "Glucosa en ayuno baja",
        "Tiempo de tromboplastina normal con fibrinógeno alto",
        "Hemoglobina elevada por policitemia",
      ],
      answer: 0,
      explanation:
        "La preeclampsia con datos de gravedad puede evolucionar a HELLP: hemólisis, enzimas hepáticas elevadas y plaquetas bajas. La presión de 160/110 con cefalea y visión borrosa ya la clasifica como grave. No esperas hipoglucemia ni fibrinógeno alto; el consumo de plaquetas es lo característico.",
      source: "Guyton 12e, cap. 61 · Ross 8e, cap. 23",
      simple:
        "Después de la semana 20, presión muy alta más dolor de cabeza y visión borrosa: el laboratorio puede mostrar plaquetas bajas e hígado alterado (HELLP).",
      why: "Es una de las principales causas de muerte materna en México: reconocer datos de gravedad decide si se interrumpe el embarazo.",
      trap: "La policitemia no es esperable; la hemólisis y el consumo de plaquetas sí. El fibrinógeno puede caer en la coagulación intravascular asociada.",
      mechanism:
        "La placentación anómala libera factores antiangiogénicos (sFlt-1) que causan disfunción endotelial generalizada: hipertensión, proteinuria, activación plaquetaria y daño hepático (elevación de transaminasas), con hemólisis microangiopática en el síndrome HELLP.",
      whyNot:
        "La glucosa baja no es rasgo del síndrome (sí del hiperinsulinismo, por ejemplo). El fibrinógeno suele consumirse, no elevarse. La policitemia no se espera: puede haber anemia hemolítica.",
      keyPoint: "Preeclampsia grave → vigilar HELLP: Hemólisis, Elevación hepática, Plaquetas bajas.",
    },
  ],
  sentidos: [
    {
      id: "x-sen-q1",
      subject: "histologia",
      level: "repaso",
      q: "¿Qué células forman el epitelio pigmentario de la retina y qué función tiene?",
      options: [
        "Células ganglionares; transmiten al nervio óptico",
        "Células epiteliales pigmentadas; absorben luz, nutren fotorreceptores y fagocitan discos",
        "Conos; detectan color",
        "Bastones; detectan luz tenue",
      ],
      answer: 1,
      explanation:
        "El epitelio pigmentario es una monocapa cúbica con melanina que absorbe la luz dispersa, nutre y protege a los fotorreceptores y fagocita sus discos renovados. Las ganglionares llevan la señal al nervio óptico, y conos y bastones son los fotorreceptores.",
      source: "Ross 8e, cap. 24",
      simple:
        "La capa negra del fondo del ojo absorbe la luz sobrante y cuida a los fotorreceptores.",
      why: "Su degeneración (retinosis pigmentaria, degeneración macular) causa ceguera: es esencial para el ciclo del retinal y la rodopsina.",
      trap: "Conos y bastones están delante del pigmentario (retina invertida): no lo forman. Las ganglionares son la vía de salida.",
      mechanism:
        "La monocapa del EPR tiene melanina que evita la dispersión de luz, transporta vitamina A para regenerar el retinal y fagocita los segmentos externos de los fotorreceptores que renuevan a diario. Su degeneración arrastra a los fotorreceptores.",
      whyNot:
        "Las ganglionares generan el potencial de acción hacia el nervio óptico. Los conos y bastones son receptores, no epitelio. Ninguno forma la capa pigmentada.",
      keyPoint: "EPR = una capa con melanina: absorbe luz, nutre y fagocita discos de fotorreceptores.",
    },
    {
      id: "x-sen-q2",
      subject: "clinica",
      level: "clinico",
      q: "Paciente con ojo rojo, dolor intenso, visión borrosa y midriasis fija, presión intraocular 50 mmHg. ¿Cuál es el diagnóstico más probable?",
      options: [
        "Conjuntivitis viral",
        "Glaucoma agudo de ángulo cerrado",
        "Uveítis anterior leve",
        "Catarata incipiente",
      ],
      answer: 1,
      explanation:
        "Ojo rojo doloroso con midriasis fija, córnea edematosa y presión muy elevada = glaucoma agudo de ángulo cerrado, una urgencia oftalmológica. La conjuntivitis no duele intensamente ni sube la presión, y la catarata no da ojo rojo ni dolor agudo.",
      source: "Guyton 12e, cap. 50 · Moore 9e, cap. 7",
      simple:
        "El desagüe del ojo se tapa de golpe: la presión sube, duele y la pupila queda fija y grande.",
      why: "Sin tratamiento (hipotensores e iridotomía láser) el nervio óptico se daña en horas.",
      trap: "La conjuntivitis da ojo rojo sin dolor severo ni midriasis fija. La uveítis tiene miosis y no la presión tan alta. La catarata no da este cuadro agudo.",
      mechanism:
        "El iris en bloque pupilar cierra el ángulo iridocorneal: el humor acuoso no drena y la presión sube bruscamente. La córnea se edematiza (visión borrosa) y el nervio óptico se comprime. La midriasis aumenta el bloqueo (por eso algunos fármacos la precipitan).",
      whyNot:
        "La conjuntivitis no eleva la presión ni fija la pupila. La uveítis da miosis, dolor sordo y no 50 mmHg. La catarata opacifica el cristalino sin ojo rojo agudo.",
      keyPoint: "Ojo rojo + dolor + midriasis fija + presión alta = glaucoma agudo de ángulo cerrado (urgencia).",
    },
  ],
};
