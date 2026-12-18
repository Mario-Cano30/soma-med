import type { SystemExtra } from "./merge";

export const endocrinoExtra: SystemExtra = {
  guide: {
    title: "Guía de estudio: sistema endocrino",
    what: "El sistema endocrino es la red de glándulas y células que liberan hormonas a la sangre para regular metabolismo, crecimiento, equilibrio hidroelectrolítico, respuesta al estrés y reproducción. Sus piezas principales son el hipotálamo, la hipófisis, la tiroides, las paratiroides, las suprarrenales, la porción endocrina del páncreas y las gónadas. A diferencia de las glándulas exocrinas, no tiene conductos: la hormona viaja por la sangre y actúa solo sobre células que expresan su receptor específico.",
    why: "Gran parte de la medicina interna pasa por el endocrino: diabetes, obesidad, enfermedades tiroideas, osteoporosis, hipertensión de origen suprarrenal y trastornos del crecimiento. Más que memorizar valores, necesitas entender ejes y retroalimentación para interpretar un perfil hormonal (TSH con T4 libre, ACTH con cortisol, PTH con calcio y fósforo). Si dominas el eje, puedes predecir los síntomas de un exceso o de un déficit y localizar la lesión en el hipotálamo, la hipófisis o la glándula periférica.",
    how: "Estudia cada glándula en cuatro pasos: dónde está y de qué origen embriológico viene, cómo se ve al microscopio, qué hormona produce y cuál es su órgano blanco, y cómo se regula su secreción. Después traduce ese eje a la clínica preguntándote si hay exceso o déficit y si la hormona trófica hipofisaria está alta (fallo primario) o baja (fallo central). Las tablas comparativas de «hormona, estímulo, efecto y freno» te ahorran memorizar casos aislados.",
    traps:
      "No confundas la adenohipófisis (anterior, epitelial, que produce seis hormonas) con la neurohipófisis (posterior, nerviosa, que solo almacena ADH y oxitocina). En la corteza suprarrenal, ordena de fuera hacia dentro las zonas GFR (glomerulosa, fasciculada, reticular) y no mezcles sal, azúcar y sexo. Cuidado con la calcitonina: baja el calcio en experimentos, pero en el adulto su papel es menor frente a la PTH. Y recuerda que la insulina es la única hormona hipoglucemiante importante; glucagón, cortisol, GH y adrenalina la contrarregulan.",
    keyRule:
      "Regla de oro de los ejes: la hormona periférica frena a sus dos jefes. Si la hormona periférica está baja y la hipofisaria está alta, el fallo es primario (de la glándula); si ambas están bajas, el fallo es central (hipotálamo o hipófisis).",
    clinical:
      "Un cortisol alto con ACTH suprimida orienta a origen suprarrenal o a glucocorticoides exógenos, mientras que un cortisol bajo con ACTH alta es típico de insuficiencia suprarrenal primaria. La diabetes se diagnostica con datos bioquímicos, no solo con síntomas, y las enfermedades tiroideas se clasifican según TSH y T4 libre. Ante un paciente con hipertensión, cálculos renales o cambios de peso inexplicables, piensa siempre en una causa hormonal tratable.",
  },
  physiology:
    "Las hormonas se clasifican por su solubilidad, y esa propiedad decide su mecanismo de acción. Las hormonas peptídicas y las catecolaminas son hidrosolubles: viajan libres en plasma, se unen a receptores de membrana y activan segundos mensajeros como el AMPc (proteína Gs), el IP3 y el calcio (proteína Gq) o cascadas de quinasas (receptor tirosina cinasa de la insulina y de los factores de crecimiento). Las hormonas esteroideas, las tiroideas y la vitamina D son liposolubles: viajan unidas a proteínas transportadoras, atraviesan la membrana y actúan sobre receptores nucleares que modifican la transcripción génica, por lo que su efecto tarda horas o días. La concentración hormonal se regula por retroalimentación negativa: la hormona de la glándula periférica inhibe la liberación de las hormonas hipotalámicas e hipofisarias que la estimulan. El eje hipotálamo-hipófisis funciona como un sistema de tres niveles (hipotálamo con factores liberadores, adenohipófisis con hormonas tróficas y glándula periférica), y la neurohipófisis solo almacena y libera ADH y oxitocina, sintetizadas en los núcleos supraóptico y paraventricular.\n\nLas hormonas tiroideas (T4 y T3, con la T3 como forma activa) se sintetizan en los folículos usando yodo captado por el transportador de sodio-yodo y tiroglobulina como matriz; la TRH hipotalámica estimula la TSH hipofisaria, que dirige la captación de yodo, la síntesis y la liberación hormonal, mientras que T3 y T4 libres frenan TRH y TSH. La T3 aumenta la transcripción de la bomba Na⁺/K⁺ ATPasa y el consumo de oxígeno en casi todos los tejidos, de modo que eleva el metabolismo basal, la termogénesis y la sensibilidad a las catecolaminas. En la corteza suprarrenal, la glomerulosa secreta aldosterona regulada por angiotensina II y potasio (retiene sodio y excreta potasio), la fasciculada produce cortisol regulado por ACTH (gluconeogénesis, catabolismo proteico, lipólisis, acción antiinflamatoria y respuesta al estrés) y la reticular produce andrógenos. La glucosa se mantiene en un equilibrio estrecho: la insulina de las células β baja la glucosa al promover la captación por GLUT4 en músculo y tejido adiposo, la glucogénesis hepática y la lipogénesis, mientras el glucagón de las células α, junto con cortisol, GH y adrenalina, la elevan mediante glucogenólisis y gluconeogénesis. El calcio sérico se defiende con la PTH, que aumenta la resorción ósea, la reabsorción renal de calcio y la activación renal de la vitamina D (1,25-dihidroxicolecalciferol) para absorber calcio en el intestino, mientras la calcitonina de las células C tiroideas tiene un efecto hipocalcemiante menor en el adulto.",
  mnemonics: [
    {
      title: "Hormonas de la adenohipófisis",
      code: "FLAT PiG",
      detail:
        "FSH, LH, ACTH y TSH (las tróficas, de células basófilas) más Prolactina y GH (de células acidófilas). El hipotálamo las controla con TRH, CRH, GnRH y GHRH, y la dopamina frena la prolactina.",
    },
    {
      title: "Capas de la corteza suprarrenal",
      code: "GFR · Glomerulosa, Fasciculada, Reticular",
      detail:
        "De fuera hacia dentro: glomerulosa (aldosterona, sal), fasciculada (cortisol, azúcar) y reticular (andrógenos, sexo). En el centro, la médula de células cromafines secreta adrenalina y noradrenalina.",
    },
    {
      title: "Efectos de la insulina",
      code: "«Mete y guarda»",
      detail:
        "Mete glucosa a músculo y tejido adiposo (GLUT4), guarda glucógeno en hígado y músculo, guarda grasa (lipogénesis) y proteínas, y con ello baja la glucemia. El glucagón hace lo contrario: saca y moviliza reservas.",
    },
    {
      title: "Zonas de la hipófisis",
      code: "Adelante ADeno, atrás NEuro",
      detail:
        "La adenohipófisis (anterior, epitelial) comprende las pars distalis, intermedia y tuberalis y produce seis hormonas. La neurohipófisis (posterior, nerviosa) comprende el infundíbulo y la pars nervosa, con pituicitos y cuerpos de Herring, y solo almacena ADH y oxitocina.",
    },
  ],
  anatomia: [
    {
      term: "Relaciones de la hipófisis: quiasma óptico y seno cavernoso",
      essential:
        "La hipófisis se relaciona por arriba con el quiasma óptico y por los lados con los senos cavernosos, que contienen la carótida interna y los pares craneales III, IV, V1, V2 y VI.",
      detail:
        "Un adenoma hipofisario que crece hacia arriba comprime el quiasma óptico y produce hemianopsia bitemporal; si invade el seno cavernoso causa oftalmoplejía y dolor facial. La hipófisis se conecta con el hipotálamo por el infundíbulo, que atraviesa el diafragma de la silla.",
      why: "Explica por qué los tumores hipofisarios se presentan con trastornos visuales o parálisis de nervios oculares, y por qué la vía transesfenoidal es el acceso quirúrgico habitual.",
      how: "El quiasma óptico descansa sobre la duramadre del diafragma de la silla; las fibras nasales, que llevan la información del campo visual temporal, se cruzan en el centro y son las primeras en sufrir con la compresión superior.",
      trap: "No confundas la hemianopsia bitemporal (compresión central del quiasma por adenoma hipofisario) con la hemianopsia homónima, propia de lesiones retroquiasmáticas del tracto óptico o de las radiaciones.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      term: "Páncreas endocrino: topografía y relaciones",
      essential:
        "El páncreas es retroperitoneal salvo la cola, con la cabeza abrazada por el asa en C del duodeno y la cola dirigida al hilio del bazo; su porción endocrina son los islotes de Langerhans, más numerosos en cuerpo y cola.",
      detail:
        "El conducto pancreático principal (de Wirsung) recorre la glándula y desemboca en la papila mayor del duodeno, casi siempre junto con el colédoco; el conducto accesorio (de Santorini) drena en la papila menor. La cabeza se relaciona por detrás con la vena cava inferior y la vena renal izquierda, y el cuerpo cruza la aorta y la vena esplénica.",
      why: "El páncreas comparte conductos con el árbol biliar y su cola se relaciona con el bazo y los vasos esplénicos; además, los tumores endocrinos (insulinomas, gastrinomas) pueden aparecer en cualquier porción.",
      how: "La sangre llega por ramas del tronco celíaco y de la mesentérica superior que forman las arcadas pancreatoduodenales; cuando el colédoco distal se obstruye, la bilis no drena y aparece ictericia obstructiva.",
      trap: "La cola del páncreas es intraperitoneal y llega al hilio esplénico: no está fija al retroperitoneo como la cabeza y el cuerpo, y su resección puede lesionar la vena esplénica.",
      source: "Moore 9e, cap. 5 (p. 707)",
    },
  ],
  histologia: [
    {
      term: "Paratiroides: células principales y oxífilas",
      essential:
        "La paratiroides está formada por cordones de células principales (las más numerosas, pequeñas y basófilas, que secretan PTH) y células oxífilas (grandes y acidófilas, cargadas de mitocondrias), separadas por tejido adiposo que aumenta con la edad.",
      detail:
        "Las células principales tienen gránulos de secreción con PTH y responden al calcio extracelular mediante el receptor sensor de calcio; las oxífilas aparecen después de la pubertad, aumentan con los años y su función no está bien establecida. En el adulto mayor, la infiltración grasa puede hacer que la glándula parezca un ganglio en cortes pequeños.",
      why: "En una biopsia intraoperatoria, confundir paratiroides con tiroides, grasa o tejido linfoide es un error frecuente; reconocer las células principales y los adipocitos es clave para identificar la glándula y entender el adenoma o la hiperplasia.",
      how: "La PTH se libera cuando baja el calcio del líquido extracelular y actúa sobre hueso, riñón e intestino (vía vitamina D); la glándula almacena poca hormona, así que responde con rapidez.",
      trap: "No confundas las células oxífilas de la paratiroides con los oncocitos del tiroides ni con las células C: las oxífilas no secretan PTH, y las células C están en el tiroides y producen calcitonina.",
      source: "Ross 8e, cap. 21 (p. 801)",
    },
    {
      term: "Islotes pancreáticos: células y arquitectura",
      essential:
        "Los islotes de Langerhans son cúmulos esferoidales de células endocrinas, pálidos en H&E, rodeados de acinos serosos oscuros y atravesados por una red de capilares fenestrados.",
      detail:
        "La célula β (insulina) es la más abundante (aproximadamente 60–70%) y suele ocupar el centro del islote; la α (glucagón) es periférica, la δ (somatostatina) regula de forma paracrina a ambas y la célula PP secreta polipéptido pancreático. Las hormonas se almacenan en gránulos y se liberan por exocitosis hacia el capilar, no por conductos.",
      why: "El islote es el modelo de glándula endocrina cordonal: sin conducto, con capilares y regulación por la concentración de sustrato (glucosa) y por hormonas vecinas; de ahí surgen la diabetes y los tumores neuroendocrinos.",
      how: "La glucosa entra a la célula β por GLUT2, se metaboliza y aumenta el ATP, lo que cierra canales de K⁺ sensibles a ATP, despolariza la membrana, abre canales de Ca²⁺ y dispara la exocitosis de insulina.",
      trap: "En H&E los islotes se ven más claros que los acinos, no más oscuros; si dudas, la inmunohistoquímica para insulina, glucagón o cromogranina A confirma el origen neuroendocrino.",
      source: "Ross 8e, cap. 21 (p. 801)",
    },
  ],
  fisiologia: [
    {
      term: "Eje renina-angiotensina-aldosterona",
      essential:
        "La caída de la perfusión renal, la hiponatremia o la estimulación simpática hacen que las células yuxtaglomerulares secreten renina, que convierte el angiotensinógeno hepático en angiotensina I y luego, por la ECA pulmonar, en angiotensina II.",
      detail:
        "La angiotensina II es un potente vasoconstrictor, estimula la sed y la liberación de aldosterona en la zona glomerulosa y de ADH; la aldosterona aumenta la reabsorción de sodio (y con ella la de agua) y favorece la excreción de potasio e hidrógeno en el túbulo distal y colector. El potasio alto también estimula directamente la glomerulosa, mientras que el péptido natriurético auricular y la dopamina la inhiben.",
      why: "Explica el tratamiento de la hipertensión y la insuficiencia cardiaca (IECA, ARA-II, antagonistas de mineralocorticoides) y por qué los diuréticos ahorradores de potasio pueden causar hiperpotasemia.",
      how: "Piénsalo como una cascada: menos flujo renal → más renina → más angiotensina II → vasoconstricción y más aldosterona → se retiene sodio y agua → sube la presión y se frena la renina por retroalimentación.",
      trap: "La aldosterona se regula sobre todo por angiotensina II y potasio, no por ACTH; sin ACTH la aldosterona se conserva relativamente, aunque el cortisol de la fasciculada sí dependa de ella.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      term: "Hormona de crecimiento y somatomedinas (IGF-1)",
      essential:
        "La GH, producida por las células acidófilas de la adenohipófisis bajo control de GHRH (estimulante) y somatostatina (inhibitoria), estimula al hígado para secretar IGF-1 (somatomedina C), mediador principal del crecimiento de hueso y cartílago.",
      detail:
        "La GH tiene efectos directos e indirectos: promueve la captación de aminoácidos y la síntesis de proteínas en músculo, moviliza ácidos grasos y reduce el uso de glucosa (efecto diabetogénico); el IGF-1 media el crecimiento lineal en las placas epifisarias. Se secreta en pulsos, sobre todo durante el sueño profundo y con el ejercicio o la hipoglucemia.",
      why: "El eje GH-IGF-1 permite entender el enanismo por déficit (hipofisario o por resistencia a la GH), el gigantismo y la acromegalia por exceso, y el uso clínico de la IGF-1 y de los antagonistas de la GH.",
      how: "GHRH hipotalámico → GH hipofisaria → hígado → IGF-1 → crecimiento; la IGF-1 y la propia GH frenan la secreción de GH y de GHRH (retroalimentación negativa), y la hormona tiroidea y la insulina son permisivas para el crecimiento.",
      trap: "La GH no actúa sola: sin hormona tiroidea y sin insulina el crecimiento no ocurre; además, el exceso de GH antes del cierre epifisario da gigantismo y después, acromegalia.",
      source: "Guyton 12e, unidad XIV",
    },
  ],
  clinical: [
    "Síndrome de Cushing: hipercortisolismo por glucocorticoides exógenos (la causa más frecuente), adenoma hipofisario (enfermedad de Cushing), tumor suprarrenal o ACTH ectópica; cursa con obesidad central, cara de luna, joroba dorsal, estrías violáceas, hipertensión, hiperglucemia y osteoporosis.",
    "Hipotiroidismo primario: la causa más frecuente es la tiroiditis de Hashimoto; cursa con fatiga, intolerancia al frío, estreñimiento, aumento de peso, piel seca y bradicardia, con TSH elevada y T4 libre baja, y se trata con levotiroxina.",
    "Hiperparatiroidismo primario: casi siempre por un adenoma paratiroideo único; produce hipercalcemia con PTH elevada o inapropiadamente normal e hipofosfatemia, y puede dar litiasis renal, dolor óseo, estreñimiento y letargo («piedras, huesos, gruñidos y gemidos»).",
  ],
  questions: [
    {
      id: "end-q7",
      subject: "anatomia",
      level: "repaso",
      q: "Un adenoma hipofisario crece hacia arriba y comprime el quiasma óptico. ¿Qué defecto visual esperas?",
      options: [
        "Hemianopsia homónima derecha",
        "Hemianopsia bitemporal",
        "Pérdida de la visión central de un solo ojo",
        "Amaurosis monocular transitoria",
      ],
      answer: 1,
      explanation:
        "El quiasma óptico descansa sobre el diafragma de la silla, arriba de la hipófisis; las fibras nasales que se cruzan en el centro conducen la información del campo visual temporal de ambos ojos, por lo que su compresión produce hemianopsia bitemporal.",
      simple:
        "El tumor empuja el cruce de las fibras visuales desde abajo y ciega los dos lados externos del campo visual: el paciente ve el mundo como con anteojeras.",
      why: "Es la forma clásica en que se presenta un macroadenoma hipofisario, antes o junto con los síntomas hormonales.",
      trap: "La hemianopsia homónima indica lesión retroquiasmática (tracto óptico, radiaciones o corteza), no compresión central del quiasma.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      id: "end-q8",
      subject: "anatomia",
      level: "repaso",
      q: "¿Cuál de las siguientes afirmaciones describe correctamente la localización del páncreas?",
      options: [
        "Es intraperitoneal en toda su extensión y se apoya sobre el estómago.",
        "Su cola se aloja en el hilio hepático y su cabeza en el bazo.",
        "Su cabeza está rodeada por el asa en C del duodeno y su cola llega al hilio del bazo.",
        "Se encuentra por delante del peritoneo, entre el colon ascendente y la pared abdominal.",
      ],
      answer: 2,
      explanation:
        "La cabeza del páncreas queda abrazada por el asa en C del duodeno y es retroperitoneal junto con el cuerpo; la cola es la única porción intraperitoneal y se dirige al hilio del bazo, donde se relaciona con los vasos esplénicos.",
      simple:
        "El páncreas es un «lagarto» atravesado en la parte alta del abdomen: la cabeza muerde el duodeno y la cola toca el bazo.",
      why: "Sus relaciones explican la ictericia obstructiva por tumores de cabeza y el riesgo de lesionar vasos esplénicos al resecar la cola.",
      trap: "La cola no está fija al retroperitoneo; por eso los tumores de cuerpo y cola pueden crecer más antes de dar síntomas.",
      source: "Moore 9e, cap. 5 (p. 707)",
    },
    {
      id: "end-q9",
      subject: "histologia",
      level: "repaso",
      q: "En una biopsia de paratiroides se observan cordones de células pequeñas con gránulos citoplásmicos que secretan hormona paratiroidea. ¿Qué células son?",
      options: [
        "Células principales",
        "Células oxífilas",
        "Células C",
        "Células foliculares",
      ],
      answer: 0,
      explanation:
        "Las células principales son las más numerosas de la paratiroides, tienen núcleo central y gránulos de PTH; las oxífilas son más grandes, acidófilas, ricas en mitocondrias y aparecen después de la pubertad. Las células C y las foliculares pertenecen al tiroides.",
      simple:
        "Las principales son las que producen PTH; las oxífilas son células grandes con muchas mitocondrias que aumentan con la edad.",
      why: "Identificar la paratiroides en una biopsia intraoperatoria depende de reconocer células principales mezcladas con adipocitos.",
      trap: "Las células oxífilas no producen PTH; tampoco son las células C tiroideas, que secretan calcitonina.",
      source: "Ross 8e, cap. 21 (p. 801)",
    },
    {
      id: "end-q10",
      subject: "histologia",
      level: "repaso",
      q: "¿Cuál es la célula más abundante de los islotes de Langerhans y qué hormona secreta?",
      options: [
        "Célula alfa, que secreta glucagón",
        "Célula delta, que secreta somatostatina",
        "Célula PP, que secreta polipéptido pancreático",
        "Célula beta, que secreta insulina",
      ],
      answer: 3,
      explanation:
        "Las células beta constituyen alrededor del 60–70% de las células de los islotes y secretan insulina; suelen ocupar el centro del islote, mientras que las alfa (glucagón) son más periféricas y las delta (somatostatina) y PP son minoritarias.",
      simple:
        "El islote es un equipo con mayoría de células beta: son las que fabrican insulina y viven en el centro.",
      why: "En la diabetes tipo 1 la destrucción selectiva de células beta agota la insulina; en la tipo 2 hay resistencia periférica y disfunción progresiva de la célula beta.",
      trap: "No confundas la célula beta del islote con las células basófilas de la adenohipófisis ni con las células C del tiroides.",
      source: "Ross 8e, cap. 21 (p. 801)",
    },
    {
      id: "end-q11",
      subject: "fisiologia",
      level: "examen",
      q: "¿Cuál de los siguientes factores estimula de forma más potente la secreción de aldosterona por la zona glomerulosa?",
      options: [
        "La hormona estimulante del tiroides (TSH)",
        "La angiotensina II y el aumento del potasio plasmático",
        "La insulina y la somatostatina",
        "La hormona paratiroidea y la calcitonina",
      ],
      answer: 1,
      explanation:
        "La angiotensina II (generada por la cascada renina-angiotensina) y la hiperpotasemia son los principales estímulos de la aldosterona. La ACTH tiene un efecto menor y transitorio; la aldosterona retiene sodio y excreta potasio e hidrógeno.",
      simple:
        "Si falta sodio o baja la presión, la renina produce angiotensina II, que manda a la glomerulosa a fabricar aldosterona; el potasio alto también la empuja.",
      why: "Los IECA, ARA-II y antagonistas de mineralocorticoides actúan sobre esta vía y pueden alterar el potasio sérico.",
      trap: "La aldosterona no se regula principalmente por ACTH: en la insuficiencia hipofisaria suele conservarse porque la renina y el potasio siguen estimulando la glomerulosa.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      id: "end-q12",
      subject: "fisiologia",
      level: "examen",
      q: "La mayor parte del crecimiento lineal inducido por la hormona de crecimiento en la placa epifisaria está mediada por:",
      options: [
        "La insulina directamente sobre el cartílago",
        "El cortisol circulante",
        "El factor de crecimiento semejante a la insulina 1 (IGF-1) producido por el hígado",
        "La prolactina",
      ],
      answer: 2,
      explanation:
        "La GH estimula al hígado para que secrete IGF-1 (somatomedina C), que actúa sobre condrocitos y osteoblastos de la placa epifisaria e impulsa el crecimiento longitudinal; la GH también tiene efectos directos sobre el metabolismo y el hueso.",
      simple:
        "La GH es el jefe que le habla al hígado; el hígado responde con IGF-1, el mensajero que hace crecer el hueso.",
      why: "El déficit de GH o de su receptor causa talla baja; el exceso antes del cierre epifisario da gigantismo y después, acromegalia.",
      trap: "La GH también eleva la glucosa (efecto diabetogénico) y moviliza grasas; no es solo una hormona de crecimiento.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      id: "end-q13",
      subject: "fisiologia",
      level: "examen",
      q: "¿Cuál de los siguientes efectos corresponde al cortisol en el organismo?",
      options: [
        "Favorece la gluconeogénesis hepática y el catabolismo de proteínas y grasas",
        "Aumenta la captación de glucosa en el músculo esquelético",
        "Estimula la síntesis de proteínas en la mayoría de los tejidos",
        "Reduce la reabsorción renal de agua libre",
      ],
      answer: 0,
      explanation:
        "El cortisol es una hormona de estrés: en el hígado induce gluconeogénesis, en músculo y tejido conjuntivo promueve el catabolismo proteico, en el adiposo favorece la lipólisis e inhibe la respuesta inflamatoria. Además tiene un efecto permisivo sobre las catecolaminas y el glucagón.",
      simple:
        "El cortisol prepara al cuerpo para la emergencia: moviliza reservas (aminoácidos, ácidos grasos) y fabrica glucosa en el hígado.",
      why: "El exceso crónico produce Cushing (hiperglucemia, atrofia muscular, osteoporosis, piel fina); el déficit causa hipoglucemia, hipotensión y cansancio.",
      trap: "La insulina es la que aumenta la captación de glucosa en músculo; el cortisol hace lo contrario y eleva la glucemia.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      id: "end-q14",
      subject: "clinica",
      level: "clinico",
      q: "Mujer de 38 años con aumento de peso central, cara redonda, estrías violáceas, hipertensión y glucosa capilar de 142 mg/dL. El cortisol libre urinario está elevado y la ACTH plasmática está suprimida. ¿Cuál es la causa más probable?",
      options: [
        "Enfermedad de Addison",
        "Enfermedad de Cushing por adenoma hipofisario",
        "Adenoma o carcinoma suprarrenal productor de cortisol",
        "Feocromocitoma",
      ],
      answer: 2,
      explanation:
        "El cuadro es un síndrome de Cushing; si la ACTH está suprimida, el exceso de cortisol es independiente de la hipófisis, lo que apunta a una lesión suprarrenal (adenoma o carcinoma) o a glucocorticoides exógenos. En la enfermedad de Cushing hipofisaria la ACTH está elevada o inapropiadamente normal, y en la de origen ectópico también es alta.",
      simple:
        "Si sobra cortisol y la ACTH está apagada, el problema está en la propia suprarrenal (o en el corticoide que el paciente toma), no en la hipófisis.",
      why: "Distinguir el Cushing dependiente de ACTH del independiente cambia el estudio (RM hipofisaria, cateterismo de senos petrosos o TC suprarrenal) y el tratamiento (cirugía hipofisaria frente a adrenalectomía).",
      trap: "La causa global más frecuente de Cushing es el uso de glucocorticoides exógenos, no un tumor; en un paciente sin esteroide previo, piensa en lesión suprarrenal si la ACTH está suprimida.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      id: "end-q15",
      subject: "clinica",
      level: "clinico",
      q: "Mujer de 45 años con fatiga, intolerancia al frío, estreñimiento, piel seca y aumento de peso. TSH 18 mUI/L (elevada) y T4 libre baja. ¿Cuál es el diagnóstico más probable?",
      options: [
        "Hipertiroidismo por enfermedad de Graves",
        "Hipotiroidismo primario, con tiroiditis de Hashimoto como causa más frecuente",
        "Hipotiroidismo central hipofisario",
        "Bocio multinodular tóxico",
      ],
      answer: 1,
      explanation:
        "T4 libre baja con TSH elevada define hipotiroidismo primario: falla la glándula tiroides y la hipófisis responde aumentando TSH. En nuestro medio la causa más común es la tiroiditis crónica de Hashimoto, autoinmune, con anticuerpos antiperoxidasa tiroidea.",
      simple:
        "Si la tiroides no produce suficiente hormona, la hipófisis grita con TSH alta; los síntomas son los de un cuerpo que funciona lento.",
      why: "El tratamiento es levotiroxina y el seguimiento se hace con TSH; en el hipotiroidismo central la TSH sería baja o normal, no alta.",
      trap: "No interpretes la TSH aislada: en el hipotiroidismo central puede ser normal o baja y el diagnóstico se apoya en la T4 libre.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      id: "end-q16",
      subject: "clinica",
      level: "clinico",
      q: "Hombre de 58 años con cólicos renales recurrentes, dolor óseo difuso, estreñimiento y somnolencia. Calcio sérico 12.4 mg/dL, fósforo 2.2 mg/dL y PTH elevada. ¿Cuál es el diagnóstico más probable?",
      options: [
        "Hiperparatiroidismo secundario por enfermedad renal crónica",
        "Hipoparatiroidismo posquirúrgico",
        "Intoxicación por vitamina D",
        "Hiperparatiroidismo primario por adenoma paratiroideo",
      ],
      answer: 3,
      explanation:
        "La hipercalcemia con hipofosfatemia y PTH elevada o inapropiadamente normal es característica del hiperparatiroidismo primario, causado en 80–85% de los casos por un adenoma paratiroideo único. La PTH moviliza calcio del hueso, aumenta su reabsorción renal y activa la vitamina D.",
      simple:
        "Demasiada PTH ordeña calcio de los huesos y lo retiene en el riñón: sube el calcio, baja el fósforo y aparecen piedras, dolor óseo y estreñimiento.",
      why: "El diagnóstico temprano evita nefrolitiasis, osteoporosis y crisis hipercalcémica; la paratiroidectomía del adenoma suele ser curativa.",
      trap: "En el hiperparatiroidismo secundario (insuficiencia renal) la PTH también está alta, pero el calcio suele ser bajo o normal y el fósforo alto; la hipercalcemia con PTH alta apunta al primario.",
      source: "Guyton 12e, unidad XIV",
    },
  ],
  flashcards: [
    {
      id: "end-f7",
      subject: "fisiologia",
      front:
        "¿Qué estímulos principales activan el eje renina-angiotensina-aldosterona y qué hace la aldosterona?",
      back: "La caída de la perfusión renal, la hiponatremia y el estímulo simpático liberan renina; la angiotensina II y la hiperpotasemia estimulan la aldosterona, que retiene sodio y excreta potasio e hidrógeno.",
      detail:
        "La angiotensina II también es vasoconstrictora y estimula la sed y la ADH; el eje se frena cuando se restauran la volemia y la presión.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      id: "end-f8",
      subject: "fisiologia",
      front:
        "¿Cómo se regula la hormona de crecimiento y qué mediador ejecuta el crecimiento lineal?",
      back: "La GHRH estimula y la somatostatina inhibe su liberación; la GH estimula al hígado a producir IGF-1 (somatomedina C), que media el crecimiento del hueso y el cartílago.",
      detail:
        "Se secreta en pulsos, sobre todo en el sueño profundo; sus efectos directos incluyen síntesis de proteínas, lipólisis y efecto diabetogénico (eleva la glucosa).",
      source: "Guyton 12e, unidad XIV",
    },
    {
      id: "end-f9",
      subject: "histologia",
      front:
        "¿Qué dos tipos de células forman el parénquima de la paratiroides y cuál secreta PTH?",
      back: "Células principales (pequeñas, basófilas, numerosas), que secretan PTH, y células oxífilas (grandes, acidófilas, ricas en mitocondrias).",
      detail:
        "Las oxífilas aumentan con la edad y su función no se conoce bien; el estroma contiene adipocitos que también se incrementan con los años.",
      source: "Ross 8e, cap. 21 (p. 801)",
    },
    {
      id: "end-f10",
      subject: "histologia",
      front:
        "¿Cómo se reconocen los islotes de Langerhans en un corte de páncreas con H&E?",
      back: "Como cúmulos redondeados y pálidos de células endocrinas, rodeados de acinos serosos oscuros y con capilares fenestrados.",
      detail:
        "La célula β (insulina) es la más abundante (60–70%) y suele ser central; la α (glucagón) es periférica; la δ (somatostatina) y la PP son minoritarias.",
      source: "Ross 8e, cap. 21 (p. 801)",
    },
    {
      id: "end-f11",
      subject: "anatomia",
      front:
        "¿Qué estructuras limitan por arriba y por los lados la hipófisis y qué síntomas da su compresión?",
      back: "Por arriba, el quiasma óptico (hemianopsia bitemporal); por los lados, los senos cavernosos con la carótida interna y los pares III, IV, V1, V2 y VI (oftalmoplejía y dolor facial).",
      detail:
        "El adenoma hipofisario puede crecer a través del diafragma de la silla y comprimir esas estructuras; la vía quirúrgica habitual es la transesfenoidal.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      id: "end-f12",
      subject: "clinica",
      front:
        "¿Cómo se distingue el síndrome de Cushing dependiente de ACTH del independiente de ACTH?",
      back: "En el dependiente de ACTH (enfermedad de Cushing hipofisaria o ACTH ectópica) la ACTH está elevada o inapropiadamente normal; en el independiente (adenoma o carcinoma suprarrenal, glucocorticoides exógenos) la ACTH está suprimida.",
      detail:
        "El hipercortisolismo da obesidad central, cara de luna, estrías violáceas, hipertensión, hiperglucemia y osteoporosis.",
      source: "Guyton 12e, unidad XIV",
    },
  ],
};
