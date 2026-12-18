import type { SystemExtra } from "./merge";

export const cardiovascularExtra: SystemExtra = {
  guide: {
    title: "Guía de estudio: sistema cardiovascular",
    what: "El sistema cardiovascular es un circuito cerrado con una bomba y una red de conductos: el corazón impulsa la sangre por arterias, capilares y venas para llevar oxígeno y nutrimentos a cada tejido y retirar desechos. Se organiza en dos circuitos en serie, el pulmonar y el sistémico, separados por el tabique cardíaco. Sus tareas se resumen en tres: generar presión, distribuir flujo y regular el volumen de líquido circulante.",
    why: "Es el sistema que más muertes causa en México y en el mundo, y explica los signos vitales, los soplos, el edema, el choque y la mayoría de las urgencias. Si entiendes presión, flujo y resistencia, puedes razonar el tratamiento del infarto, la hipertensión y la insuficiencia cardíaca sin memorizar listas. Además, casi todas las demás materias (renal, respiratorio, farmacología) vuelven al gasto cardíaco.",
    how: "Sigue la sangre en orden: venas cavas → aurícula derecha → ventrículo derecho → tronco pulmonar → pulmones → venas pulmonares → aurícula izquierda → ventrículo izquierdo → aorta → tejidos → venas. En cada estación identifica la válvula que atraviesa, la presión que hay y el tipo de vaso; luego une la anatomía con la histología de la pared (íntima, media y adventicia) y con la fisiología (precarga, poscarga, contractilidad y resistencia periférica). Cierra cada tema con un caso clínico: dolor torácico, disnea, edema, síncope o soplo.",
    traps:
      "Creer que todas las arterias llevan sangre oxigenada (las pulmonares llevan sangre desoxigenada y las venas pulmonares, oxigenada). Confundir gasto cardíaco con volumen sistólico; mezclar precarga con poscarga; olvidar que el primer ruido es el cierre de las válvulas auriculoventriculares y el segundo el de las semilunares. Y el error más costoso: atribuir la presión arterial solo al corazón, cuando también la determinan el volumen y la resistencia periférica.",
    keyRule:
      "Presión arterial media = gasto cardíaco × resistencia periférica total, y gasto cardíaco = frecuencia cardíaca × volumen sistólico. Si una variable sube sin que las demás cambien, la presión sube; si el gasto cae, la presión cae salvo que la resistencia compense.",
    clinical:
      "El infarto se trata contra el reloj: cada minuto de retraso cuesta miocardio, por eso la meta es abrir la arteria responsable en menos de 90 minutos. La insuficiencia cardíaca no es solo «corazón débil»: es un síndrome de congestión y baja perfusión que se reconoce por disnea, ortopnea, edema y BNP elevado.",
  },
  physiology:
    "El ciclo cardíaco es la secuencia de contracción y relajación que se repite con cada latido: la sístole ventricular expulsa la sangre y la diástole permite el llenado, y en reposo la diástole dura cerca del doble que la sístole. El volumen sistólico (unos 70 mL) depende de tres variables: la precarga (volumen de fin de diástole que estira la fibra), la poscarga (resistencia que el ventrículo debe vencer para expulsar) y la contractilidad (fuerza intrínseca del miocardio). La relación de Frank-Starling establece que, dentro de límites fisiológicos, a mayor estiramiento de la fibra mayor fuerza de contracción, de modo que el corazón expulsa lo que recibe. El gasto cardíaco es el producto de la frecuencia por el volumen sistólico (GC = FC × VS) y en reposo ronda 5 L/min; el simpático lo eleva por efectos cronotrópico e inotrópico positivos y el vago lo frena. El retorno venoso es el factor que más influye en el gasto a corto plazo, porque determina directamente la precarga.\n\nLa presión arterial se regula en tres escalas de tiempo: en segundos, los barorreceptores de los senos carotídeos y del cayado aórtico detectan el estiramiento de la pared y ajustan el tono simpático y vagal; en minutos, el sistema renina-angiotensina-aldosterona responde a la caída de la perfusión renal con angiotensina II (vasoconstrictora) y aldosterona (retiene sodio y agua); en días, el riñón ajusta el volumen por presión natriurética. La presión arterial media es aproximadamente el gasto cardíaco por la resistencia periférica total, así que la vasoconstricción o la retención de sodio la elevan sin que el corazón cambie. En la microcirculación, el intercambio ocurre en los capilares: la presión hidrostática empuja el líquido hacia el intersticio en el extremo arteriolar y la presión oncótica de las proteínas lo atrae de vuelta en el extremo venular, con un pequeño drenaje linfático que recoge el exceso. Cuando sube la hidrostática (insuficiencia cardíaca, obstrucción venosa) o baja la oncótica (desnutrición, cirrosis, síndrome nefrótico), el líquido se acumula en el intersticio y aparece edema.",
  mnemonics: [
    {
      title: "Orden de las válvulas en el flujo",
      code: "T-M-P-A · «Tres Monjas Pasan Agua»",
      detail:
        "La sangre entra por la tricúspide (derecha) o la mitral (izquierda) y sale por la pulmonar (derecha) o la aórtica (izquierda). Las dos primeras son auriculoventriculares y las dos últimas semilunares.",
    },
    {
      title: "Capas del corazón de dentro hacia fuera",
      code: "E-M-E · «Endo, Mio, Epi»",
      detail:
        "Endocardio (endotelio y tejido subendotelial), miocardio (músculo estriado cardíaco) y epicardio (hoja visceral del pericardio seroso). Por fuera del epicardio está el pericardio fibroso.",
    },
    {
      title: "Determinantes del gasto cardíaco",
      code: "GC = FC × VS · VS = «Pre-Pos-Con»",
      detail:
        "La frecuencia cardíaca y el volumen sistólico determinan el gasto; el volumen sistólico depende de la precarga, la poscarga y la contractilidad.",
    },
    {
      title: "Factores de riesgo cardiovascular mayores",
      code: "T-O-D-H + D",
      detail:
        "Tabaco, Obesidad, Diabetes, Hipertensión y Dislipidemia son los cinco modificables clásicos; se suman sedentarismo, edad, sexo masculino y herencia.",
    },
  ],
  anatomia: [
    {
      term: "Irrigación coronaria y territorios",
      essential:
        "El corazón se irriga por las arterias coronarias derecha e izquierda, que nacen de los senos aórticos y son las primeras ramas de la aorta. La izquierda se bifurca en descendente anterior y circunfleja; la derecha irriga el ventrículo derecho y, en la mayoría de las personas, también los nodos sinoauricular y auriculoventricular.",
      detail:
        "La descendente anterior irriga la cara anterior del ventrículo izquierdo, el ápex y los dos tercios anteriores del tabique. La circunfleja irriga la pared lateral y la coronaria derecha, la cara inferior en cerca del 85 % de los casos (dominancia derecha). El retorno venoso va por las venas cardíacas al seno coronario, que desemboca en la aurícula derecha.",
      why: "El territorio de cada arteria explica qué pared se infarta y qué alteraciones aparecen en las derivaciones del electrocardiograma.",
      how: "La obstrucción aguda de una coronaria produce isquemia primero y necrosis después, avanzando desde el subendocardio hacia el epicardio.",
      trap: "La descendente anterior no nace de la aorta: es rama de la coronaria izquierda. La subclavia y la coronaria no comparten origen.",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
    {
      term: "Arco aórtico y sus ramas",
      essential:
        "La aorta ascendente se continúa con el arco aórtico, que pasa por el mediastino superior y emite tres ramas: tronco braquiocefálico, arteria carótida común izquierda y arteria subclavia izquierda. El tronco braquiocefálico se divide en carótida común derecha y subclavia derecha.",
      detail:
        "El arco pasa por delante de la tráquea y por encima de la bifurcación del tronco pulmonar; en su concavidad se encuentra el ligamento arterioso, resto del conducto arterioso fetal. Después continúa como aorta descendente torácica, que atraviesa el diafragma hacia el abdomen.",
      why: "De estas ramas depende la exploración de los pulsos de cuello y brazos, y su anatomía explica la coartación aórtica y las diferencias de presión entre miembros.",
      how: "La presión del ventrículo izquierdo impulsa la sangre por la aorta ascendente, el arco y la aorta descendente; cada rama se distribuye por su territorio.",
      trap: "La subclavia derecha no nace directamente del arco: sale del tronco braquiocefálico. Solo la subclavia izquierda es rama directa del arco.",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
  ],
  histologia: [
    {
      term: "Válvulas cardíacas",
      essential:
        "Las valvas cardíacas son pliegues de endocardio sostenidos por un núcleo de tejido conjuntivo denso y son avasculares. Se insertan en los anillos fibrosos del esqueleto fibroso, que separa las cámaras y aísla eléctricamente aurículas de ventrículos.",
      detail:
        "Cada valva tiene una capa esponjosa del lado auricular, rica en glucosaminoglucanos; una capa fibrosa central de colágeno denso; y una capa elástica del lado ventricular. La superficie está tapizada por endotelio, el mismo que continúa con el endocardio de la pared.",
      why: "La avascularidad explica que una valva lesionada cicatrice mal y que la fiebre reumática deje secuelas fibróticas y estenosis crónicas.",
      how: "El esqueleto fibroso ancla las valvas, impide que los anillos se dilaten y obliga al impulso eléctrico a pasar solo por el nodo auriculoventricular.",
      trap: "El esqueleto fibroso no es hueso ni cartílago: es tejido conjuntivo denso, y las valvas no tienen vasos sanguíneos propios.",
      source: "Ross 8e, cap. 13 (p. 449)",
    },
    {
      term: "Células del sistema de conducción",
      essential:
        "El nodo sinoauricular, el nodo auriculoventricular, el haz de His y las fibras de Purkinje están formados por miocitos cardíacos modificados, más pequeños y pálidos que los de trabajo, con pocas miofibrillas y glucógeno abundante. Las fibras de Purkinje son las más grandes del sistema y se ubican en el subendocardio ventricular.",
      detail:
        "El nodo sinoauricular se sitúa en la unión de la vena cava superior con la aurícula derecha, y el nodo auriculoventricular en el tabique interauricular, cerca del seno coronario. Las fibras de Purkinje llevan el estímulo a los ventrículos y su palidez se debe a la escasez de miofibrillas y a la riqueza en glucógeno.",
      why: "Reconocer su aspecto evita confundirlas con células dañadas o tumorales y explica por qué resisten mejor la isquemia.",
      how: "Su membrana tiene canales de sodio activados por hiperpolarización que producen la despolarización diastólica lenta; al llegar al umbral se dispara el potencial de acción y el impulso se propaga por uniones comunicantes.",
      trap: "Las células de Purkinje no son neuronas ni fibras nerviosas: son miocitos modificados. Su palidez es normal, no necrosis.",
      source: "Ross 8e, cap. 13 (p. 449)",
    },
  ],
  fisiologia: [
    {
      term: "Potencial de acción cardíaco y acoplamiento excitación-contracción",
      essential:
        "El potencial de acción del miocito ventricular tiene cinco fases: despolarización rápida por entrada de sodio (0), repolarización inicial (1), meseta por entrada de calcio y salida de potasio (2), repolarización rápida (3) y reposo (4). La meseta dura unos 200–300 ms y corresponde al periodo refractario absoluto, que impide el tétanos cardíaco.",
      detail:
        "El calcio que entra por los canales tipo L durante la meseta desencadena la liberación de calcio del retículo sarcoplásmico (liberación de calcio inducida por calcio), que activa la contracción. Para relajarse, el miocito recaptura calcio al retículo y lo saca por el intercambiador sodio-calcio.",
      why: "Explica por qué los bloqueadores de canales de calcio frenan el corazón, por qué una extrasístole cae fuera del periodo refractario y por qué el corazón no puede tetanizarse.",
      how: "El estímulo abre canales de sodio dependientes de voltaje, la célula se despolariza, entra calcio y el retículo libera más calcio; luego lo recaptura y lo expulsa para relajarse.",
      trap: "La meseta no es un descanso: es una fase activa con alto consumo de energía y entrada de calcio. Confundirla con la diástole es un error frecuente.",
      source: "Guyton 12e, cap. 9",
    },
    {
      term: "Intercambio capilar y fuerzas de Starling",
      essential:
        "El paso de líquido entre el capilar y el intersticio depende de cuatro presiones: la hidrostática capilar (saca líquido), la hidrostática intersticial (mete líquido), la oncótica capilar (atrae líquido) y la oncótica intersticial (saca líquido). La ley de Starling resume el flujo como Q = Kf × (ΔP − Δπ).",
      detail:
        "En el extremo arteriolar la hidrostática supera la oncótica y hay filtración; en el extremo venular ocurre lo contrario y hay reabsorción. El pequeño exceso que queda en el intersticio lo drena el sistema linfático.",
      why: "Es la base para entender el edema, el choque y la respuesta a los líquidos intravenosos.",
      how: "El endotelio capilar es permeable al agua y a los solutos pequeños pero no a las proteínas; la albúmina mantiene la presión oncótica y retiene líquido dentro del vaso.",
      trap: "La presión oncótica no depende del sodio sino de las proteínas, sobre todo la albúmina; por eso el edema por desnutrición no se corrige solo con sal.",
      source: "Guyton 12e, cap. 16",
    },
  ],
  clinical: [
    "La estenosis aórtica grave da la tríada de angina, síncope de esfuerzo y disnea; el soplo es sistólico eyectivo y irradia a las carótidas, con pulso parvus et tardus. Es la valvulopatía que más se beneficia del reemplazo valvular.",
    "La insuficiencia cardíaca se reconoce por disnea, ortopnea, edema y BNP o NT-proBNP elevados; los IECA o ARA II, los betabloqueadores y los antagonistas de mineralocorticoides reducen la mortalidad, mientras los diuréticos solo alivian la congestión.",
    "En endocarditis infecciosa la presentación clásica es fiebre, soplo nuevo y hemocultivos positivos tras un procedimiento dental o en usuarios de drogas intravenosas; se buscan los criterios de Duke y se toma ecocardiograma antes de operar o embolizar.",
  ],
  questions: [
    {
      id: "car-q7",
      subject: "anatomia",
      level: "repaso",
      q: "¿Qué arteria irriga la cara anterior del ventrículo izquierdo y los dos tercios anteriores del tabique interventricular?",
      options: [
        "Arteria circunfleja",
        "Arteria coronaria derecha",
        "Arteria descendente anterior",
        "Arteria marginal izquierda",
      ],
      answer: 2,
      explanation:
        "La descendente anterior, rama de la coronaria izquierda, recorre el surco interventricular anterior y perfunde la cara anterior del ventrículo izquierdo, el ápex y los dos tercios anteriores del tabique. La circunfleja irriga la pared lateral y la coronaria derecha, la cara inferior en la mayoría de las personas.",
      simple:
        "La descendente anterior es la «autopista anterior»: si se tapa, el infarto es anterior y suele ser extenso.",
      why: "Conocer el territorio permite predecir qué derivaciones del electrocardiograma se alteran (V1–V4 en el infarto anterior).",
      trap: "La descendente anterior no sale de la aorta: es rama de la coronaria izquierda, junto con la circunfleja.",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
    {
      id: "car-q8",
      subject: "anatomia",
      level: "examen",
      q: "¿Cuál de estos vasos nace directamente del arco aórtico?",
      options: [
        "Tronco braquiocefálico",
        "Arteria subclavia derecha",
        "Arteria coronaria izquierda",
        "Arteria pulmonar izquierda",
      ],
      answer: 0,
      explanation:
        "Del arco aórtico nacen tres ramas: el tronco braquiocefálico, la carótida común izquierda y la subclavia izquierda. El tronco braquiocefálico se divide después en carótida común derecha y subclavia derecha; las coronarias nacen de la aorta ascendente y las pulmonares del tronco pulmonar.",
      simple:
        "El arco aórtico reparte tres tuberías: tronco braquiocefálico, carótida izquierda y subclavia izquierda.",
      why: "De estas ramas depende la exploración de los pulsos de cuello y brazos y la comprensión de la coartación aórtica.",
      trap: "La subclavia derecha no nace del arco: sale del tronco braquiocefálico, por eso no es una rama directa.",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
    {
      id: "car-q9",
      subject: "histologia",
      level: "repaso",
      q: "¿De qué está formada la valva de una válvula cardíaca?",
      options: [
        "Epitelio escamoso estratificado y cartílago hialino",
        "Endocardio con un núcleo central de tejido conjuntivo denso",
        "Miocardio y pericardio fibroso",
        "Músculo liso con una lámina elástica interna",
      ],
      answer: 1,
      explanation:
        "Cada valva es un pliegue de endocardio: endotelio por ambas caras, una capa esponjosa rica en glucosaminoglucanos del lado auricular, una capa fibrosa de colágeno denso en el centro y una capa elástica del lado ventricular. Es avascular y se inserta en el esqueleto fibroso.",
      simple:
        "La valva es endocardio doblado con un relleno de colágeno: piel por fuera y cuerda resistente por dentro.",
      why: "Su avascularidad explica la mala cicatrización tras una endocarditis y la tendencia a la fibrosis y la calcificación.",
      trap: "No contiene cartílago ni miocardio: si ves músculo en una valva, estás mirando el anillo o el miocardio vecino.",
      source: "Ross 8e, cap. 13 (p. 449)",
    },
    {
      id: "car-q10",
      subject: "histologia",
      level: "repaso",
      q: "¿Qué característica distingue a las fibras de Purkinje de los miocitos ventriculares de trabajo?",
      options: [
        "Son más pequeñas y oscuras por su exceso de miofibrillas",
        "Tienen núcleos múltiples en la periferia",
        "Son más grandes, pálidas y ricas en glucógeno, con pocas miofibrillas",
        "Carecen de membrana plasmática y de núcleo",
      ],
      answer: 2,
      explanation:
        "Las fibras de Purkinje son miocitos cardíacos modificados para conducir: son más grandes, su citoplasma se ve pálido porque tienen pocas miofibrillas y abundante glucógeno, y se localizan en el subendocardio ventricular. Los miocitos de trabajo son más pequeños, eosinófilos y llenos de miofibrillas.",
      simple:
        "Purkinje es un cable grande y claro lleno de glucógeno; el miocito de trabajo es músculo oscuro lleno de fibras.",
      why: "Su glucógeno las hace más resistentes a la hipoxia y explica que sigan conduciendo cuando el miocardio ya está isquémico.",
      trap: "Su palidez no es degeneración ni necrosis: es su aspecto normal por la escasez de miofibrillas.",
      source: "Ross 8e, cap. 13 (p. 449)",
    },
    {
      id: "car-q11",
      subject: "fisiologia",
      level: "examen",
      q: "La meseta del potencial de acción del miocito ventricular se debe principalmente a:",
      options: [
        "Entrada rápida de sodio por canales dependientes de voltaje",
        "Salida de calcio del retículo sarcoplásmico",
        "Cierre simultáneo de todos los canales iónicos",
        "Entrada de calcio por canales tipo L y salida de potasio",
      ],
      answer: 3,
      explanation:
        "En la fase 2 entra calcio por los canales lentos tipo L y sale potasio, de modo que los flujos se equilibran y el voltaje se mantiene cerca de 0 mV durante 200–300 ms. El calcio que entra inicia además la liberación de calcio del retículo sarcoplásmico que contrae al miocito.",
      simple:
        "La meseta es un empate: entra calcio y sale potasio al mismo ritmo, así que el voltaje no baja todavía.",
      why: "Explica el periodo refractario largo, que impide el tétanos cardíaco y limita la frecuencia máxima de los latidos.",
      trap: "La meseta no la produce el sodio (fase 0) ni la salida de potasio sola (fase 3): es el equilibrio entre calcio y potasio.",
      source: "Guyton 12e, cap. 9",
    },
    {
      id: "car-q12",
      subject: "fisiologia",
      level: "examen",
      q: "Un paciente sano recibe un aumento de volumen por venoclisis sin cambio en la frecuencia cardíaca ni en la contractilidad. Según el mecanismo de Frank-Starling, ¿qué ocurre?",
      options: [
        "El volumen sistólico disminuye porque el corazón se estira menos",
        "El volumen sistólico aumenta porque el mayor estiramiento de la fibra produce más fuerza",
        "El gasto cardíaco no cambia porque la poscarga es constante",
        "La presión arterial cae por vasodilatación refleja inmediata",
      ],
      answer: 1,
      explanation:
        "El mayor retorno venoso aumenta la precarga y estira las fibras ventriculares en diástole; dentro de límites fisiológicos ese estiramiento mejora la interacción de actina y miosina y produce una contracción más fuerte, con mayor volumen sistólico. Así el corazón expulsa lo que recibe sin depender del sistema nervioso.",
      simple:
        "Entra más sangre, la fibra se estira como una resortera y el corazón la expulsa con más fuerza.",
      why: "Explica por qué un paciente con hemorragia compensa con taquicardia y por qué no se debe sobrecargar de líquidos a un ventrículo fallido.",
      trap: "Frank-Starling no dice que más volumen siempre mejore el gasto: en el ventrículo dilatado y fallido, el exceso de precarga reduce la eyección.",
      source: "Guyton 12e, cap. 20",
    },
    {
      id: "car-q13",
      subject: "fisiologia",
      level: "examen",
      q: "En el extremo venular del capilar, ¿qué ocurre con el líquido intersticial?",
      options: [
        "La presión oncótica supera la hidrostática y el líquido se reabsorbe",
        "No hay intercambio porque las presiones son iguales",
        "La presión hidrostática supera la oncótica y el líquido se filtra",
        "El líquido es filtrado en su totalidad por el sistema linfático",
      ],
      answer: 0,
      explanation:
        "A lo largo del capilar la presión hidrostática cae por la resistencia, mientras la presión oncótica de las proteínas permanece casi constante. En el extremo venular la oncótica supera a la hidrostática y el líquido vuelve al vaso; el pequeño exceso que queda lo drena la linfa.",
      simple:
        "En la entrada del capilar el agua sale empujada; en la salida las proteínas la jalan de vuelta.",
      why: "Cuando sube la hidrostática (insuficiencia cardíaca) o baja la oncótica (desnutrición, cirrosis), el equilibrio se rompe y aparece edema.",
      trap: "La reabsorción no es total ni la hacen los linfáticos: los linfáticos solo drenan el remanente que no regresa al vaso.",
      source: "Guyton 12e, cap. 16",
    },
    {
      id: "car-q14",
      subject: "clinica",
      level: "clinico",
      q: "Hombre de 72 años con angina al esfuerzo, síncope al subir escaleras y disnea progresiva. A la exploración hay un soplo sistólico eyectivo que irradia a las carótidas y un pulso débil y lento. ¿Cuál es el diagnóstico más probable?",
      options: [
        "Insuficiencia mitral",
        "Comunicación interventricular",
        "Pericarditis constrictiva",
        "Estenosis aórtica grave",
      ],
      answer: 3,
      explanation:
        "La tríada de angina, síncope de esfuerzo y disnea orienta a estenosis aórtica grave; el soplo sistólico eyectivo que irradia a las carótidas y el pulso parvus et tardus son sus signos clásicos. La insuficiencia mitral da un soplo sistólico que irradia a la axila, no a las carótidas.",
      simple:
        "Válvula aórtica estrecha es una puerta angosta: el ventrículo duele, el paciente se desmaya al esfuerzo y el pulso sale débil.",
      why: "Reconocer la tríada y el soplo evita tratarlo como asma o angina y lleva a ecocardiograma y reemplazo valvular a tiempo.",
      trap: "El síncope de esfuerzo en este contexto no es benigno: es por caída del gasto al no poder aumentar la eyección.",
      source: "Guyton 12e, cap. 23",
    },
    {
      id: "car-q15",
      subject: "clinica",
      level: "clinico",
      q: "Paciente de 35 años con fiebre de dos semanas, soplo cardíaco nuevo y dos extracciones dentales recientes. ¿Cuál es la conducta inicial más útil para el diagnóstico?",
      options: [
        "Administrar antibióticos de inmediato y no cultivar",
        "Solicitar troponina y una radiografía de tórax",
        "Tomar tres juegos de hemocultivos antes del primer antibiótico y realizar ecocardiograma",
        "Repetir el examen físico en una semana",
      ],
      answer: 2,
      explanation:
        "El cuadro sugiere endocarditis infecciosa: fiebre, soplo nuevo y un factor de riesgo como un procedimiento dental. El diagnóstico se apoya en los criterios de Duke: hemocultivos persistentes, ecocardiograma con vegetaciones y criterios clínicos. Los hemocultivos deben tomarse antes del antibiótico para no esterilizar la sangre.",
      simple:
        "Fiebre, soplo nuevo y puerta de entrada dental hacen pensar en endocarditis: primero la sangre al laboratorio y luego el antibiótico.",
      why: "La endocarditis no tratada destruye la válvula o emboliza al cerebro; la demora en cultivos y ecocardiograma retrasa el tratamiento correcto.",
      trap: "Un soplo no se descarta como funcional solo porque el paciente tenga fiebre: un soplo nuevo con fiebre obliga a descartar endocarditis.",
      source: "Ross 8e, cap. 13 (p. 449)",
    },
    {
      id: "car-q16",
      subject: "clinica",
      level: "clinico",
      q: "¿Cuál de los siguientes grupos farmacológicos ha demostrado reducir la mortalidad en la insuficiencia cardíaca con fracción de eyección reducida?",
      options: [
        "Diuréticos de asa",
        "Digoxina",
        "Nitroglicerina",
        "IECA o ARA II",
      ],
      answer: 3,
      explanation:
        "Los IECA, los ARA II y los antagonistas de mineralocorticoides bloquean la activación neurohormonal crónica (renina-angiotensina-aldosterona y sistema simpático) y reducen la mortalidad, no solo los síntomas. Los diuréticos de asa alivian la congestión y la digoxina disminuye las hospitalizaciones, pero ninguno de los dos prolonga por sí solo la supervivencia.",
      simple:
        "Los diuréticos quitan el agua; los IECA frenan la hormona que enferma al corazón y por eso lo hacen vivir más.",
      why: "Distingue tratar el síntoma (congestión) de modificar la enfermedad; es una pregunta frecuente de farmacología clínica y cardiología.",
      trap: "La digoxina no reduce la mortalidad y los diuréticos no deben usarse como monoterapia en la insuficiencia cardíaca.",
      source: "Guyton 12e, cap. 22",
    },
  ],
  flashcards: [
    {
      id: "car-f7",
      subject: "anatomia",
      front: "¿Cuáles son las tres ramas directas del arco aórtico?",
      back: "Tronco braquiocefálico, arteria carótida común izquierda y arteria subclavia izquierda.",
      detail:
        "El tronco braquiocefálico se divide en carótida común derecha y subclavia derecha.",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
    {
      id: "car-f8",
      subject: "anatomia",
      front: "¿Dónde desemboca el seno coronario y qué recoge?",
      back: "En la aurícula derecha; recoge la mayor parte de la sangre venosa del corazón.",
      detail:
        "Es el tercer vaso que entra a la aurícula derecha, junto con las venas cava superior e inferior.",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
    {
      id: "car-f9",
      subject: "histologia",
      front:
        "¿Cómo se reconocen las fibras de Purkinje en el subendocardio ventricular?",
      back: "Son más grandes que los miocitos de trabajo, pálidas, con pocas miofibrillas y ricas en glucógeno.",
      detail: "Su glucógeno las hace más resistentes a la isquemia.",
      source: "Ross 8e, cap. 13 (p. 449)",
    },
    {
      id: "car-f10",
      subject: "histologia",
      front: "¿Cuáles son las capas de una valva cardíaca y de qué está hecha?",
      back: "Esponjosa (lado auricular), fibrosa (central, colágeno denso) y elástica (lado ventricular); es un pliegue avascular de endocardio.",
      detail:
        "El esqueleto fibroso ancla las valvas y aísla eléctricamente aurículas de ventrículos; la calcificación con la edad es la causa más frecuente de estenosis aórtica.",
      source: "Ross 8e, cap. 13 (p. 449)",
    },
    {
      id: "car-f11",
      subject: "fisiologia",
      front: "Fases del potencial de acción del miocito ventricular",
      back: "0: despolarización por entrada rápida de Na⁺; 1: repolarización inicial; 2: meseta por Ca²⁺ tipo L y salida de K⁺; 3: repolarización por salida de K⁺; 4: reposo.",
      detail:
        "La meseta dura 200–300 ms y corresponde al periodo refractario que impide el tétanos cardíaco.",
      source: "Guyton 12e, cap. 9",
    },
    {
      id: "car-f12",
      subject: "fisiologia",
      front: "¿Qué dice la ley de Starling sobre el intercambio capilar?",
      back: "El paso de líquido depende del balance entre la presión hidrostática y la oncótica: filtra en el extremo arteriolar y se reabsorbe en el venular.",
      detail: "Q = Kf × (ΔP − Δπ); el remanente lo drena el sistema linfático.",
      source: "Guyton 12e, cap. 16",
    },
  ],
};
