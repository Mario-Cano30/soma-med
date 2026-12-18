import type { SystemExtra } from "./merge";

export const tegumentarioExtra: SystemExtra = {
  mnemonics: [
    {
      title: "Dermatomas clave",
      code: "C6 pulgar · T4 tetillas · T10 ombligo · L1 ingle · S1 planta",
      detail:
        "Puntos de referencia rápidos para explorar la sensibilidad y localizar el nivel de una lesión medular.",
    },
  ],
  anatomia: [
    {
      term: "Dermatomas: mapa sensitivo de la piel",
      essential:
        "Un dermatoma es el territorio de piel inervado por las fibras sensitivas de un solo nervio espinal. El mapa es ordenado: C5 hombro, C6 pulgar, C7 dedo medio, T4 tetillas, T10 ombligo, L1 ingle y S1 borde lateral del pie.",
      detail:
        "En el tronco los dermatomas forman bandas casi horizontales; en los miembros se estiran siguiendo el brote del miembro. La exploración por pinchazo y tacto ligero compara ambos lados y permite ubicar una lesión medular o radicular.",
      why: "Localizar el nivel sensitivo es la forma más rápida de sospechar a qué altura de la médula o de la raíz está la lesión, antes de tener una imagen.",
      how: "Cada nervio espinal recibe fibras de un segmento medular. Las fibras ascienden por el cordón posterior y el espinotalámico, de modo que una hemisección medular produce pérdida del dolor y la temperatura contralateral por debajo de la lesión.",
      trap: "Los dermatomas se superponen con los vecinos: la pérdida de un solo dermatoma puede ser sutil. Y el ombligo es T10, no T12; las tetillas son T4.",
      source: "Moore 9e, cap. 1 (p. 88)",
    },
  ],
  histologia: [
    {
      term: "Células no queratinocíticas de la epidermis",
      essential:
        "Junto a los queratinocitos hay tres poblaciones: melanocitos (producen melanina, derivan de la cresta neural), células de Langerhans (dendríticas, presentan antígeno) y células de Merkel (mecanorreceptores del tacto fino).",
      detail:
        "El melanocito se sitúa en la capa basal y transfiere melanosomas a los queratinocitos, que forman un velo sobre su núcleo para proteger el ADN de la radiación UV. La célula de Langerhans es la centinela inmunitaria de la epidermis; la de Merkel se asocia a una terminación nerviosa y abunda en pulpejos y labios.",
      why: "Tres de las enfermedades cutáneas más frecuentes se explican por estas células: melanoma (melanocito), dermatitis por contacto (Langerhans) y pérdida de tacto fino en neuropatías (Merkel).",
      how: "Los melanocitos migran desde la cresta neural durante el desarrollo embrionario; por eso los trastornos de la migración de células de la cresta, como el piebaldismo, dejan zonas sin pigmento.",
      trap: "La célula de Merkel no confunde con el corpúsculo de Meissner: Merkel detecta presión sostenida y tacto fino discriminativo (adaptación lenta); Meissner está en la papila dérmica y detecta tacto ligero cambiante (adaptación rápida).",
      source: "Ross 8e, cap. 15 (p. 541)",
    },
    {
      term: "Glándulas sudoríparas ecrinas y apocrinas",
      essential:
        "Las ecrinas son tubulares simples, están en toda la piel (máximas en palmas y plantas), producen sudor acuoso por secreción merocrina y desembocan directamente en la superficie. Las apocrinas se limitan a axila, areola y periné, desembocan en el folículo piloso y su secreción tiene olor.",
      detail:
        "La ecrina tiene una porción secretora enrollada y un conducto que atraviesa la epidermis; su sudor es hipotónico y rico en NaCl, urea y lactato. La apocrina se vuelve activa en la pubertad, es sensible a hormonas y su olor depende de las bacterias cutáneas. Las glándulas ceruminosas del conducto auditivo son apocrinas modificadas.",
      why: "Las dos glándulas explican cuadros distintos: la hiperhidrosis afecta sobre todo ecrinas de palmas y axilas; la hidradenitis afecta folículos y glándulas apocrinas de la axila y la ingle.",
      how: "El sudor ecrino se forma por secreción activa de cloro y sodio hacia la luz y el agua sigue por ósmosis; en el conducto se reabsorbe parte del sodio. La inervación es simpática posganglionar con acetilcolina, una excepción al simpático adrenérgico habitual.",
      trap: "Las glándulas sebáceas son holocrinas y desembocan en el folículo; las ecrinas son merocrinas y no desembocan en el folículo. No confundas apocrina con sebácea.",
      source: "Ross 8e, cap. 15 (p. 541)",
    },
  ],
  fisiologia: [
    {
      term: "Receptores cutáneos: mecanorreceptores y adaptación",
      essential:
        "Meissner (papila dérmica) responde al tacto ligero y a cambios rápidos; Merkel (capa basal) a la presión sostenida y los bordes; Pacini (dermis profunda e hipodermis) a la vibración; Ruffini a la distensión de la piel. Las terminaciones libres detectan dolor y temperatura.",
      detail:
        "Los de adaptación rápida (Meissner, Pacini) descargan al inicio y al final del estímulo; los de adaptación lenta (Merkel, Ruffini) mantienen la descarga mientras el estímulo persiste. La densidad de receptores es máxima en pulpejos, labios y punta de la lengua: por eso ahí la discriminación entre dos puntos es de 2 a 3 mm.",
      why: "Explica por qué podemos ignorar la ropa en unos segundos (adaptación) y por qué distinguimos dos puntos en la yema del dedo pero no en la espalda (densidad de receptores y tamaño de campos receptivos).",
      how: "El estímulo mecánico deforma la membrana del receptor y abre canales iónicos; la despolarización genera potenciales de acción que viajan por fibras Aβ (tacto) o Aδ y C (dolor y temperatura).",
      trap: "El dolor no tiene receptor especializado: lo generan terminaciones nerviosas libres por estímulos mecánicos, químicos o térmicos. La adaptación es del receptor, pero el dolor no se adapta de la misma forma.",
      source: "Guyton 12e, cap. 47",
    },
  ],
  clinical: [
    "El signo de Nikolsky (desprendimiento de la epidermis al presionar suavemente la piel) es positivo en pénfigo vulgar y en la necrólisis epidérmica tóxica; ayuda a distinguir enfermedad ampollosa autoinmunitaria o por fármacos.",
    "En las quemaduras de espesor parcial aparecen ampollas y la síntesis de epitelio parte de los anexos (folículos y glándulas sudoríparas) conservados; las de espesor completo son indoloras, blancas o acartonadas y requieren injerto.",
    "El melanoma acral lentiginoso (palmas, plantas, lecho ungueal) es el subtipo más frecuente en personas de piel oscura; una banda pigmentada nueva o que cambia en la uña obliga a valoración dermatológica.",
  ],
  questions: [
    {
      id: "teg-q7",
      subject: "histologia",
      level: "repaso",
      q: "¿Qué célula dendrítica de la epidermis presenta antígenos a los linfocitos T y actúa como centinela inmunitaria?",
      options: [
        "Melanocito",
        "Célula de Langerhans",
        "Célula de Merkel",
        "Queratinocito basal",
      ],
      answer: 1,
      explanation:
        "La célula de Langerhans es una célula dendrítica derivada de la médula ósea que capta antígenos en la piel y migra al ganglio linfático para presentarlos. El melanocito produce melanina y la célula de Merkel es un mecanorreceptor.",
      simple:
        "Langerhans es el detective de la epidermis: atrapa al intruso y se lo lleva al ganglio para mostrarlo al ejército.",
      why: "Las células de Langerhans son la puerta de entrada de la respuesta inmune cutánea y participan en la dermatitis por contacto.",
      trap: "No es un melanocito: ese produce pigmento. Langerhans = inmunidad; Merkel = tacto; melanocito = pigmento.",
      source: "Ross 8e, cap. 15 (p. 541)",
    },
    {
      id: "teg-q8",
      subject: "histologia",
      level: "repaso",
      q: "¿Qué glándula sudorípara desemboca en el folículo piloso, se localiza en axila y periné y debe su olor a las bacterias cutáneas?",
      options: ["Ecrina", "Sebácea", "Apocrina", "Ceruminosa"],
      answer: 2,
      explanation:
        "La glándula apocrina desemboca en el folículo piloso, se activa en la pubertad y su secreción viscosa adquiere olor al degradarse por las bacterias de la piel. La ecrina desemboca directamente en la superficie y la sebácea es una glándula holocrina.",
      simple:
        "Si desemboca en el pelo y huele, es apocrina; si da sudor acuoso en toda la piel, es ecrina.",
      why: "La hidradenitis supurativa afecta justamente el complejo folículo-apocrino de axila e ingle.",
      trap: "La glándula ceruminosa del oído es una apocrina modificada, pero la pregunta se refiere a las de la piel axilar. Y la ecrina NO desemboca en el folículo.",
      source: "Ross 8e, cap. 15 (p. 541)",
    },
    {
      id: "teg-q9",
      subject: "anatomia",
      level: "repaso",
      q: "¿A qué nivel medular corresponde el dermatoma de la piel que rodea al ombligo?",
      options: ["T4", "T6", "T10", "L1"],
      answer: 2,
      explanation:
        "El ombligo es un punto de referencia clásico del dermatoma T10. T4 corresponde a las tetillas, T6 a la región xifoidea y L1 a la ingle.",
      simple:
        "Tetillas = T4 (cuatro letras), ombligo = T10 (diez letras en «ombligo» no, pero suena a «T-diez»).",
      why: "Explorar el nivel sensitivo con puntos de referencia permite sospechar la altura de una lesión medular antes de la imagen.",
      trap: "El ombligo no es T12 ni L1: es T10. L1 es la ingle.",
      source: "Moore 9e, cap. 1 (p. 88)",
    },
    {
      id: "teg-q10",
      subject: "clinica",
      level: "clinico",
      q: "Un adulto sufre quemaduras que abarcan toda la cara anterior del tronco y todo el brazo derecho. Según la regla de los nueve de Wallace, ¿qué porcentaje aproximado de superficie corporal quemada tiene?",
      options: ["18 %", "22 %", "27 %", "36 %"],
      answer: 2,
      explanation:
        "La cara anterior del tronco equivale a 18 % y un brazo completo a 9 %; en total, 27 %. La regla de los nueve permite estimar la superficie quemada de forma rápida para calcular líquidos con Parkland (4 mL × kg × % quemado).",
      simple:
        "Cada brazo vale 9, cada pierna 18, el tronco anterior 18: 18 + 9 = 27 %.",
      why: "La estimación de la superficie quemada guía la reposición de líquidos y el triage.",
      trap: "En el adulto la cabeza vale 9 %, pero en el niño la cabeza pesa más en la fórmula y las piernas menos: la regla de los nueve del adulto no se aplica igual al lactante.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      id: "teg-q11",
      subject: "fisiologia",
      level: "examen",
      q: "¿Qué mecanorreceptor cutáneo de adaptación rápida se localiza en dermis profunda e hipodermis y responde a la vibración?",
      options: [
        "Célula de Merkel",
        "Corpúsculo de Ruffini",
        "Corpúsculo de Pacini",
        "Terminación nerviosa libre",
      ],
      answer: 2,
      explanation:
        "El corpúsculo de Pacini es grande, está en la dermis profunda e hipodermis y se adapta rápido; su respuesta óptima es la vibración de 200 a 300 Hz. Merkel y Ruffini son de adaptación lenta y las terminaciones libres detectan dolor y temperatura.",
      simple:
        "Pacini = «pac» profundo, vibración; Meissner = tacto fino que cambia; Merkel = presión que sostienes; Ruffini = piel estirada.",
      why: "La sensibilidad vibratoria explorada con diapasón evalúa fibras Aβ y cordones posteriores; se pierde temprano en la neuropatía diabética.",
      trap: "Meissner también es de adaptación rápida, pero está en la papila dérmica y detecta tacto ligero, no vibración profunda.",
      source: "Guyton 12e, cap. 47",
    },
    {
      id: "teg-q12",
      subject: "fisiologia",
      level: "examen",
      q: "¿Qué vía nerviosa y neurotransmisor controlan la sudoración ecrina termorreguladora?",
      options: [
        "Simpático adrenérgico con noradrenalina",
        "Parasimpático colinérgico con acetilcolina",
        "Simpático colinérgico con acetilcolina",
        "Sensitivo somático con sustancia P",
      ],
      answer: 2,
      explanation:
        "Las glándulas ecrinas reciben fibras simpáticas posganglionares que liberan acetilcolina sobre receptores muscarínicos (una excepción al simpático adrenérgico clásico). Por eso la atropina inhibe la sudoración.",
      simple:
        "El simpático manda, pero usa acetilcolina en lugar de adrenalina para las glándulas sudoríparas.",
      why: "Explica que los anticolinérgicos (atropina, antihistamínicos de primera generación, antidepresivos tricíclicos) causen sequedad de piel y riesgo de golpe de calor.",
      trap: "El simpático usa noradrenalina en el corazón y los vasos, pero acetilcolina en las glándulas sudoríparas ecrinas. Y no hay parasimpático para la piel.",
      source: "Guyton 12e, unidad XIII",
    },
    {
      id: "teg-q13",
      subject: "anatomia",
      level: "repaso",
      q: "¿Qué músculo liso inserta en la dermis y en la vaina del folículo piloso, y eriza el pelo al contraerse?",
      options: [
        "Músculo papilar",
        "Músculo erector del pelo",
        "Músculo dartos",
        "Músculo ciliar",
      ],
      answer: 1,
      explanation:
        "El músculo erector del pelo o arrector pili es un haz de músculo liso que va del folículo a la dermis papilar; al contraerse eriza el pelo y comprime la glándula sebácea. Lo inerva el simpático.",
      simple: "El erector del pelo es el que pone la «carne de gallina».",
      why: "Su contracción exprime sebo y, en animales peludos, atrapa aire como aislante; en humanos es un vestigio reflejo.",
      trap: "El dartos es músculo liso del escroto; el ciliar del ojo; el papilar está en el corazón. Ninguno eriza el pelo.",
      source: "Ross 8e, cap. 15 (p. 541)",
    },
    {
      id: "teg-q14",
      subject: "fisiologia",
      level: "examen",
      q: "Durante el ejercicio intenso en un ambiente caluroso, ¿cuál es el principal mecanismo de pérdida de calor?",
      options: [
        "Radiación",
        "Conducción",
        "Convección",
        "Evaporación del sudor",
      ],
      answer: 3,
      explanation:
        "Cuando la temperatura ambiental se acerca o supera la de la piel, la radiación, conducción y convección dejan de eliminar calor e incluso lo ganan; la evaporación del sudor se convierte en el mecanismo dominante (hasta ~580 kcal por litro evaporado).",
      simple:
        "Si el ambiente está tan caliente como tú, soplar no enfría: solo sudar y evaporar.",
      why: "Con humedad alta el sudor no se evapora y el riesgo de golpe de calor aumenta aunque el paciente sude.",
      trap: "El sudor que gotea no enfría: solo el que se evapora. Por eso la hiperhidrosis no protege en clima húmedo.",
      source: "Guyton 12e, unidad XIII",
    },
    {
      id: "teg-q15",
      subject: "clinica",
      level: "clinico",
      q: "Una mujer de 34 años presenta placas eritematosas bien delimitadas con escamas plateadas en codos y rodillas. La biopsia muestra paraqueratosis, acantosis con crestas elongadas y microabscesos de neutrófilos en el estrato córneo. ¿Cuál es el diagnóstico más probable?",
      options: [
        "Dermatitis atópica",
        "Psoriasis vulgar",
        "Tiña corporal",
        "Pénfigo vulgar",
      ],
      answer: 1,
      explanation:
        "La combinación de placas con escamas plateadas en superficies extensoras y el patrón histológico de paraqueratosis, acantosis regular y microabscesos de neutrófilos (de Munro) es característica de la psoriasis, una enfermedad inflamatoria crónica mediada por el eje IL-23/IL-17.",
      simple:
        "Codos y rodillas + escamas plateadas + microabscesos de neutrófilos = psoriasis.",
      why: "La psoriasis acelera el recambio epidérmico de 4 semanas a pocos días y se asocia a artritis psoriásica, obesidad y síndrome metabólico.",
      trap: "La dermatitis atópica predilecta pliegues flexores y cursa con espongiosis; la tiña tiene hifas con tinción de PAS; el pénfigo da ampollas intraepidérmicas por anticuerpos contra desmogleína.",
      source: "Ross 8e, cap. 15 (p. 541)",
    },
    {
      id: "teg-q16",
      subject: "clinica",
      level: "clinico",
      q: "¿En cuál de las siguientes enfermedades el signo de Nikolsky suele ser positivo?",
      options: [
        "Dermatitis herpetiforme",
        "Porfiria cutánea tarda",
        "Pénfigo vulgar",
        "Psoriasis en placa",
      ],
      answer: 2,
      explanation:
        "El signo de Nikolsky es positivo cuando la epidermis se desprende al frotar la piel sana: ocurre en el pénfigo vulgar (ampolla intraepidérmica por anticuerpos contra desmogleína 3) y en la necrólisis epidérmica tóxica, donde la unión dermoepidérmica se separa por apoptosis masiva de queratinocitos.",
      simple:
        "Si la piel se «pela» con el dedo, piensa en pénfigo o necrólisis epidérmica tóxica.",
      why: "El pénfigo vulgar requiere tratamiento inmunosupresor y puede comprometer la vida por pérdida de barrera y sobreinfección.",
      trap: "En el penfigoide ampolloso la ampolla es subepidérmica y el Nikolsky suele ser negativo; la dermatitis herpetiforme da ampollas en codos y rodillas con IgA en papilas.",
      source: "Ross 8e, cap. 15 (p. 541)",
    },
  ],
  flashcards: [
    {
      id: "teg-f7",
      subject: "histologia",
      front: "Tres células no queratinocíticas de la epidermis y su función",
      back: "Melanocito (melanina, cresta neural), célula de Langerhans (presenta antígeno) y célula de Merkel (mecanorreceptor de tacto fino).",
      detail:
        "El melanocito ocupa la capa basal; Langerhans es dendrítica; Merkel se asocia a una terminación nerviosa.",
      source: "Ross 8e, cap. 15 (p. 541)",
    },
    {
      id: "teg-f8",
      subject: "histologia",
      front: "Diferencia entre glándula sudorípara ecrina y apocrina",
      back: "Ecrina: toda la piel, sudor acuoso, desemboca en la superficie, simpático colinérgico. Apocrina: axila/periné, desemboca en el folículo, olor, hormonodependiente.",
      detail: "Las ceruminosas del oído son apocrinas modificadas.",
      source: "Ross 8e, cap. 15 (p. 541)",
    },
    {
      id: "teg-f9",
      subject: "anatomia",
      front: "Dermatomas clave para explorar la sensibilidad",
      back: "C6 pulgar, C7 dedo medio, T4 tetillas, T10 ombligo, L1 ingle, S1 borde lateral del pie.",
      detail:
        "La pérdida de un dermatoma aislado puede ser sutil por superposición con los vecinos.",
      source: "Moore 9e, cap. 1 (p. 88)",
    },
    {
      id: "teg-f10",
      subject: "fisiologia",
      front: "Receptores de tacto: Meissner, Merkel, Pacini y Ruffini",
      back: "Meissner: tacto ligero, adaptación rápida (papila dérmica). Merkel: presión sostenida (basal). Pacini: vibración (dermis profunda). Ruffini: distensión de la piel.",
      detail:
        "El dolor y la temperatura los detectan terminaciones nerviosas libres.",
      source: "Guyton 12e, cap. 47",
    },
    {
      id: "teg-f11",
      subject: "clinica",
      front: "Signo de Nikolsky: qué es y en qué enfermedades aparece",
      back: "Desprendimiento de la epidermis al frotar la piel; positivo en pénfigo vulgar y necrólisis epidérmica tóxica.",
      detail:
        "En el penfigoide ampolloso (ampolla subepidérmica) suele ser negativo.",
      source: "Ross 8e, cap. 15 (p. 541)",
    },
    {
      id: "teg-f12",
      subject: "fisiologia",
      front: "Fases de la cicatrización de una herida cutánea",
      back: "Hemostasia (minutos), inflamación (días 1–3), proliferación (tejido de granulación y epitelización, días a semanas) y remodelación (meses a un año).",
      detail:
        "Los miofibroblastos contraen la herida; el colágeno III se reemplaza por colágeno I.",
      source: "Ross 8e, cap. 15 (p. 541)",
    },
  ],
};
