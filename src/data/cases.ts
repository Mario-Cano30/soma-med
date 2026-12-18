import type { ClinicalCase } from "../types";
import { CASES_EXTRA } from "./cases-extra";

export const CASES: ClinicalCase[] = [
  {
    id: "caso-celular",
    systemId: "celular",
    title: "Resfriados que no se van",
    vignette:
      "Niño de 6 años con infecciones respiratorias recurrentes desde el año de vida, tos crónica con esputo espeso, heces grasosas y mal olor, y poco crecimiento pese a comer bien. Su madre refiere que su sudor «sabe salado». Nació a término con meconio espeso que tardó en expulsar.",
    vitals: "FR 24 rpm · FC 108 lpm · T 37.4 °C · SpO₂ 94 % · Peso p3",
    findings: [
      "Tórax: estertores roncantes bilaterales e hiperinsuflación",
      "Abdomen: distendido, con masas blandas palpables por heces retenidas",
      "Laboratorio: cloruro en sudor 92 mmol/L (repetido en dos ocasiones)",
      "Esteatorrea documentada en heces",
    ],
    steps: [
      {
        q: "¿Cuál es el defecto molecular de fondo en este paciente?",
        options: [
          "Déficit de alfa-1 antitripsina en el epitelio respiratorio",
          "Un canal de cloruro epitelial (CFTR) que no funciona y retiene sodio y agua dentro de la célula",
          "Cilios inmóviles que no pueden mover el moco",
          "Falta de surfactante alveolar",
        ],
        answer: 1,
        why: "En la fibrosis quística el CFTR no transporta cloruro a la luz; el sodio y el agua no acompañan, el moco se deshidrata y se vuelve espeso. La alfa-1 antitripsina protege al pulmón del enfisema y los cilios inmóviles son de la discinesia ciliar primaria.",
      },
      {
        q: "¿Qué estudio confirma el diagnóstico?",
        options: [
          "Prueba del sudor con cloruro elevado",
          "Radiografía de tórax con hiperclaridad",
          "Espirometría obstructiva",
          "Cultivo de esputo positivo",
        ],
        answer: 0,
        why: "La prueba del sudor muestra cloruro >60 mmol/L en dos ocasiones; es el estándar diagnóstico clásico. La radiografía y la espirometría describen consecuencias, no la causa, y el cultivo solo refleja colonización.",
      },
      {
        q: "¿Por qué este niño tiene esteatorrea y baja de peso?",
        options: [
          "Porque el páncreas produce demasiadas enzimas y digiere la grasa antes de tiempo",
          "Porque la bilis no llega al intestino por obstrucción del colédoco",
          "Porque los tapones de moco espeso obstruyen los conductos pancreáticos y causan insuficiencia exocrina",
          "Porque el intestino no absorbe vitamina K",
        ],
        answer: 2,
        why: "El mismo moco deshidratado tapa los conductillos pancreáticos: las enzimas no llegan al duodeno y la grasa no se digiere. No es un exceso enzimático ni una obstrucción biliar; la vitamina K sí se absorbe mal, pero como consecuencia, no como causa.",
      },
    ],
    closure:
      "Fibrosis quística con compromiso pulmonar y pancreático. El manejo incluye higiene bronquial y antibióticos para las exacerbaciones, enzimas pancreáticas con alimentos, vitaminas liposolubles y, en casos seleccionados, moduladores del CFTR. La fisioterapia respiratoria diaria reduce la carga de infecciones.",
    takeaway:
      "Un solo canal defectuoso explica pulmón, páncreas, intestino y sudor salado: cuando varios órganos « fallan » en la misma dirección, busca una única proteína epitelial.",
    source: "Ross 8e, cap. 5 · Guyton 12e, cap. 79",
  },
  {
    id: "caso-musculoesqueletico",
    systemId: "musculoesqueletico",
    title: "Una caída en casa",
    vignette:
      "Mujer de 74 años que resbala en su casa y cae sobre la cadera derecha. Refiere dolor intenso en la ingle que no le permite ponerse de pie. Menopausia a los 48 años, sin tratamiento hormonal, baja ingesta de lácteos y poca exposición al sol. Nunca se fracturó.",
    vitals: "PA 138/82 mmHg · FC 92 lpm · FR 18 rpm · T 36.6 °C · Dolor 8/10",
    findings: [
      "Miembro derecho acortado y rotado hacia afuera",
      "Radiografía: fractura del cuello femoral derecho",
      "Densitometría previa: T-score de -2.8 en columna lumbar",
      "Vitamina D sérica baja",
    ],
    steps: [
      {
        q: "¿Qué proceso celular explica la fragilidad de su hueso?",
        options: [
          "Exceso de osteoblastos que mineralizan sin control",
          "Falta de condrocitos en el cartílago de crecimiento",
          "Remodelación desequilibrada: la resorción por osteoclastos supera a la formación por osteoblastos",
          "Conversión de la médula roja en médula amarilla",
        ],
        answer: 2,
        why: "El hueso se renueva toda la vida, pero tras la menopausia el equilibrio se rompe a favor de los osteoclastos y la masa ósea cae. Los osteoblastos en exceso producirían hueso anómalo, no fragilidad, y el cartílago de crecimiento ya no participa a esta edad.",
      },
      {
        q: "¿Cómo contribuyó la menopausia temprana?",
        options: [
          "Los estrógenos aceleran la resorción ósea; al faltar, aumenta la pérdida",
          "Los estrógenos inhiben la resorción; al faltar, los osteoclastos trabajan más",
          "La progesterona mantiene la masa ósea; su caída es la causa principal",
          "No tiene relación alguna con el hueso",
        ],
        answer: 1,
        why: "Los estrógenos frenan a los osteoclastos; cuando cesan en la menopausia, la resorción se acelera varios años. La progesterona tiene un papel menor y el vínculo con el hueso óseo está bien establecido.",
      },
      {
        q: "¿Qué medida a largo plazo reduce nuevas fracturas en esta paciente?",
        options: [
          "Solo inmovilizar la cadera tras la cirugía",
          "Evitar todo ejercicio para no caerse",
          "Suplementar calcio y vitamina D y valorar un antirresortivo como un bisfosfonato",
          "Transfundir concentrado eritrocitario",
        ],
        answer: 3,
        why: "El enunciado correcto es la cuarta opción: corregir calcio y vitamina D y añadir un bisfosfonato que inhibe a los osteoclastos disminuye el riesgo de nuevas fracturas. El ejercicio adaptado, lejos de evitarse, fortalece músculo y equilibrio.",
      },
    ],
    closure:
      "Fractura de cadera sobre osteoporosis establecida. El tratamiento agudo es quirúrgico y temprano; el de fondo busca restaurar el equilibrio de remodelación: calcio, vitamina D, ejercicio de impacto adaptado, prevención de caídas y fármacos antirresortivos o formadores según el riesgo.",
    takeaway:
      "El hueso es tejido vivo que se remodela: la osteoporosis es una enfermedad de osteoclastos sin freno, no simplemente «hueso viejo».",
    source: "Moore 9e, cap. 6 · Ross 8e, cap. 7",
  },
  {
    id: "caso-tegumentario",
    systemId: "tegumentario",
    title: "Un lunar que cambió",
    vignette:
      "Hombre de 58 años, trabajador de campo con exposición solar crónica, que nota desde hace 8 meses una lesión pigmentada en la espalda que creció, cambió de color y a veces sangra al rascarse. No tiene antecedentes familiares de cáncer de piel, pero nunca usa protector solar.",
    vitals: "PA 126/78 mmHg · FC 76 lpm · FR 16 rpm · T 36.8 °C · IMC 27",
    findings: [
      "Lesión de 9 mm, bordes irregulares, dos tonos de café y negro",
      "Dermatoscopia: red pigmentaria atípica y vasos en «puntos»",
      "Palpación: sin adenopatías axilares",
      "Biopsia: proliferación de melanocitos atípicos que invaden la dermis",
    ],
    steps: [
      {
        q: "¿Qué conjunto de signos orienta a esta sospecha?",
        options: [
          "Asimetría, bordes irregulares, color variado, diámetro mayor de 6 mm y evolución",
          "Solo el tamaño mayor de 1 cm",
          "Solo la presencia de pelo en la lesión",
          "Que sea plana y sin síntomas",
        ],
        answer: 0,
        why: "Es el ABCDE del melanoma: Asimetría, Bordes irregulares, Color variado, Diámetro >6 mm y Evolución. Ningún signo aislado basta; la evolución es el más útil para el paciente que se vigila.",
      },
      {
        q: "¿De qué célula derivan estas lesiones y dónde reside normalmente?",
        options: [
          "De los queratinocitos de la capa espinosa",
          "De las células de Langerhans de la dermis",
          "De los melanocitos de la capa basal, que transfieren melanina al queratinocito",
          "De los fibroblastos de la hipodermis",
        ],
        answer: 3,
        why: "El melanoma nace del melanocito basal, productor de melanina. Los queratinocitos forman la mayor parte de la epidermis, las células de Langerhans son presentadoras de antígeno y los fibroblastos fabulan la dermis.",
      },
      {
        q: "¿Qué dato pronostico se busca en el reporte de patología?",
        options: [
          "El grosor de invasión (Breslow) en milímetros",
          "El número de folículos pilosos",
          "El color exacto de la lesión clínica",
          "La cantidad de glándulas sebáceas adyacentes",
        ],
        answer: 1,
        why: "El índice de Breslow —profundidad de invasión desde la superficie— es el predictor pronóstico más importante y guía márgenes y ganglio centinela. Los folículos y las glándulas no tienen valor pronóstico aquí.",
      },
    ],
    closure:
      "Melanoma cutáneo invasor. El tratamiento inicial es la escisión amplia con márgenes según el Breslow y la valoración del ganglio centinela; el seguimiento incluye la piel completa y educación sobre fotoprotección. La detección temprana cambia el pronóstico de forma dramática.",
    takeaway:
      "En piel, «cambió» es el síntoma más valioso: toda lesión pigmentada que evoluciona merece dermatoscopia y, ante la duda, biopsia.",
    source: "Ross 8e, cap. 14 · Moore 9e, cap. 3",
  },
  {
    id: "caso-sangre-inmune",
    systemId: "sangre-inmune",
    title: "Cansancio y uñas frágiles",
    vignette:
      "Mujer de 44 años con 6 meses de fatiga progresiva, intolerancia al esfuerzo, caída de cabello y uñas quebradizas. Refiere reglas muy abundantes desde hace años y dieta vegetariana reciente. Toma té con las comidas «para ayudar a la digestión».",
    vitals: "PA 112/70 mmHg · FC 98 lpm · FR 16 rpm · T 36.7 °C · IMC 24",
    findings: [
      "Palidez conjuntival y queilosis angular",
      "Hemoglobina 8.1 g/dL, VCM 68 fL, RDW elevado",
      "Ferritina 9 ng/mL, hierro sérico bajo, transferrina alta",
      "Sin sangre visible en heces; prueba de sangre oculta positiva",
    ],
    steps: [
      {
        q: "¿Qué patrón de laboratorio define el problema?",
        options: [
          "Anemia macrocítica con B12 baja",
          "Anemia microcítica e hipocrómica con ferritina baja",
          "Anemia normocítica con reticulocitos altos",
          "Neutropenia con leucocitos bajos",
        ],
        answer: 1,
        why: "La ferritina es el depósito de hierro: baja en la ferropenia, con glóbulos rojos pequeños (VCM bajo) y pobres en hemoglobina. La B12 baja produce macrocitosis, no microcitosis.",
      },
      {
        q: "¿Cuál es la causa más probable más allá de la dieta?",
        options: [
          "Pérdida crónica de sangre: reglas abundantes y probable sangrado digestivo oculto",
          "Hemólisis autoinmune",
          "Aplasia medular",
          "Exceso de eritropoyetina",
        ],
        answer: 0,
        why: "La ferropenia en un adulto casi siempre significa pérdida de sangre o ingesta/absorción insuficiente; la prueba de sangre oculta positiva obliga a estudiar el tubo digestivo. La hemólisis cursa con reticulocitos altos e ictericia.",
      },
      {
        q: "¿Por qué el té con las comidas empeora la absorción?",
        options: [
          "Porque la cafeína destruye la vitamina C",
          "Porque inhibe la eritropoyetina renal",
          "Porque sus taninos quelan el hierro no-hemo e impiden su absorción",
          "Porque acelera el tránsito y expulsa el hierro",
        ],
        answer: 2,
        why: "Los taninos del té (y el calcio) se unen al hierro vegetal y reducen su absorción; la vitamina C, en cambio, la favorece. Separar té y comidas ricas en hierro es una medida práctica y barata.",
      },
    ],
    closure:
      "Anemia ferropénica por pérdida crónica de sangre con dieta baja en hierro hemo. El tratamiento repone hierro (idealmente endovenoso si hay intolerancia o mala absorción), trata la causa ginecológica y digestiva y corrige la dieta. La ferritina guía la duración: hay que rellenar depósitos, no solo normalizar la hemoglobina.",
    takeaway:
      "Ferritina baja = hierro faltante hasta demostrar lo contrario; en un adulto, la pregunta obligada es «¿por dónde está perdiendo sangre?».",
    source: "Guyton 12e, cap. 32 · Ross 8e, cap. 10",
  },
  {
    id: "caso-cardiovascular",
    systemId: "cardiovascular",
    title: "Disnea que despierta de noche",
    vignette:
      "Hombre de 68 años con hipertensión de 15 años de evolución, que desde hace un mes se despierta a las 3 a. m. con falta de aire y necesita sentarse o dormir con tres almohadas. En la semana aumentó 3 kg y los zapatos le quedan apretados. Fumador activo.",
    vitals: "PA 158/96 mmHg · FC 104 lpm · FR 22 rpm · T 36.9 °C · SpO₂ 93 %",
    findings: [
      "Edemas con fóvea hasta media pierna, ingurgitación yugular",
      "Cráquidos basales bilaterales",
      "Radiografía: cardiomegalia y redistribución vascular pulmonar",
      "Péptido natriurético cerebral (BNP) muy elevado",
    ],
    steps: [
      {
        q: "¿Qué falla fisiológica explica la disnea nocturna?",
        options: [
          "El lado derecho no bombea y la sangre se estanca en las piernas",
          "El ventrículo izquierdo no puede expulsar el volumen y la presión retrocede al pulmón",
          "Las arterias coronarias están obstruidas por completo",
          "El pericardio se engrosó y no deja llenar al corazón",
        ],
        answer: 3,
        why: "En decúbito, el retorno venoso aumenta y el ventrículo izquierdo disfuncionante no lo maneja: la presión sube hacia el pulmón (ortoepnea y disnea paroxística nocturna). El fallo derecho explica los edemas, pero la disnea aguda nocturna nace del corazón izquierdo.",
      },
      {
        q: "¿Por qué sube el BNP en este paciente?",
        options: [
          "Porque el riñón lo produce ante la sobrecarga",
          "Porque los miocitos ventriculares estirados lo secretan como respuesta compensadora",
          "Porque la hipófisis lo libera por la taquicardia",
          "Es un marcador de infección",
        ],
        answer: 1,
        why: "El BNP se libera del miocardio distendido y promueve natriuresis y vasodilatación: es la confirmación bioquímica de la sobrecarga. No lo producen riñón ni hipófisis.",
      },
      {
        q: "¿Qué ley del corazón describe la respuesta inicial del ventrículo sobrecargado?",
        options: [
          "Ley de Laplace aplicada a la pared arterial",
          "Ley de Bernoulli con la velocidad de eyección",
          "Ley de Frank-Starling: más precarga, más fuerza de contracción hasta cierto límite",
          "Ley de Poiseuille sin cambios en la viscosidad",
        ],
        answer: 0,
        why: "Con más volumen de fin de diástole el ventrículo se contrae más fuerte (Frank-Starling); pasado el punto óptimo, la ley deja de compensar. Laplace relaciona tensión parietal con radio y presión en la remodelación, y Poiseuille con la resistencia vascular.",
      },
    ],
    closure:
      "Insuficiencia cardiaca con fracción de eyección reducida, probablemente hipertensiva e isquémica. El manejo incluye diuréticos para la congestión, bloqueo neurohormonal (IECA/ARA, betabloqueador, antagonista de aldosterona), control de la presión arterial y abandono del tabaco. La ley de Frank-Starling explica por qué el corazón «se las arregla» hasta que deja de poder.",
    takeaway:
      "Ortopnea + edemas + BNP alto = corazón izquierdo que no puede con la precarga; el BNP es la voz bioquímica del ventrículo estirado.",
    source: "Guyton 12e, cap. 9 y 20 · Moore 9e, cap. 1",
  },
  {
    id: "caso-respiratorio",
    systemId: "respiratorio",
    title: "Tos de fumador que ya no alcanza",
    vignette:
      "Hombre de 65 años con 40 paquetes-año de cigarrillo, tos crónica con expectoración matutina y disnea progresiva: ya no sube el segundo piso sin parar. Ha perdido 6 kg en un año y usa oxígeno solo al dormir. Su esposa nota que respira con los labios fruncidos.",
    vitals: "PA 132/84 mmHg · FC 92 lpm · FR 24 rpm · T 36.8 °C · SpO₂ 89 %",
    findings: [
      "Tórax en barril, hipersonoridad y murmullo vesicular disminuido",
      "Espirometría: VEF₁/FVC 0.52 tras broncodilatador",
      "Gasometría: hipoxemia crónica con PaCO₂ elevada",
      "Hematocrito 54 % (policitemia secundaria)",
    ],
    steps: [
      {
        q: "¿Qué cambio estructural pulmonar domina en el enfisema?",
        options: [
          "Engrosamiento de la membrana basal bronquial",
          "Destrucción de paredes alveolares con pérdida de superficie de intercambio",
          "Acumulación de líquido intersticial",
          "Neumotórax bilateral",
        ],
        answer: 1,
        why: "En el enfisema se rompen los tabiques alveolares: menos superficie, menos retroceso elástico y aire atrapado. La bronquitis crónica sí engrosa la pared bronquial, pero es el componente obstructivo, no la pérdida alveolar.",
      },
      {
        q: "¿Cómo se clasifica el trastorno ventilatorio?",
        options: [
          "Restrictivo, por fibrosis intersticial",
          "Obstructivo, por VEF₁/FVC reducida",
          "Mixto con neumotórax",
          "Neuromuscular por debilidad diafragmática",
        ],
        answer: 2,
        why: "Un cociente VEF₁/FVC <0.70 tras broncodilatador define limitación obstructiva (EPOC). El restrictivo baja ambas capacidades conservando el cociente; aquí el problema es vaciar, no llenar.",
      },
      {
        q: "¿Por qué el hematocrito está elevado?",
        options: [
          "Por deshidratación crónica",
          "Por estimulación eritropoyética secundaria a la hipoxemia",
          "Por hemólisis compensadora",
          "Por transfusiones previas",
        ],
        answer: 0,
        why: "La hipoxia crónica estimula la eritropoyetina renal y la médula produce más glóbulos rojos: policitemia secundaria que intenta compensar el bajo oxígeno arterial. No hay hemólisis ni transfusiones en la historia.",
      },
    ],
    closure:
      "EPOC con enfisema y bronquitis crónica, tabaquismo como causa principal. El único tratamiento que modifica la historia es dejar de fumar; bronquiodilatadores, rehabilitación pulmonar y vacunación reducen exacerbaciones. Cuando la hipoxemia es crónica aparece el cor pulmonale: el ventrículo derecho paga la cuenta.",
    takeaway:
      "VEF₁/FVC bajo = obstrucción; el alvéolo destruido no se repara, pero el tabaco sí se puede dejar.",
    source: "Guyton 12e, cap. 42 · Ross 8e, cap. 19",
  },
  {
    id: "caso-digestivo",
    systemId: "digestivo",
    title: "Dolor que se va a la espalda",
    vignette:
      "Mujer de 52 años con obesidad y enfermedad litiásica vesicular conocida, que tras una comida copiosa presenta dolor epigástrico intenso irradiado a la espalda, náuseas y vómitos repetidos. No consume alcohol. El dolor la obliga a sentarse inclinada hacia adelante.",
    vitals: "PA 118/74 mmHg · FC 112 lpm · FR 22 rpm · T 38.1 °C · IMC 33",
    findings: [
      "Epigastrio doloroso con defensa leve; signo de Grey-Turner incipiente",
      "Lipasa 5 veces el límite superior (amilasa también elevada)",
      "Ecografía: coledocolitiasis y vesícula distendida",
      "Calcio sérico bajo; glucosa elevada",
    ],
    steps: [
      {
        q: "¿Qué evento inicia la lesión pancreática?",
        options: [
          "Activación prematura de enzimas digestivas dentro del páncreas",
          "Infección bacteriana primaria del conducto pancreático",
          "Obstrucción del píloro por úlcera",
          "Hiperplasia de las células acinares",
        ],
        answer: 0,
        why: "Las proteasas se activan dentro de la glándula y empiezan a autodigerirla: es una enfermedad de enzimas fuera de lugar. La infección llega después, no inicia el cuadro, y el píloro no está comprometido.",
      },
      {
        q: "¿A qué se debe el calcio sérico bajo?",
        options: [
          "A menor ingesta de lácteos",
          "A hiperparatiroidismo con resorción ósea",
          "A saponificación: el calcio se une a la grasa necrótica per pancreática",
          "A pérdidas renales de calcio",
        ],
        answer: 2,
        why: "Las lipasas liberan ácidos grasos que atrapan calcio en el tejido necrótico (saponificación): el calcio sérico cae y es marcador de gravedad. No hay hiperparatiroidismo ni pérdidas renales en la historia.",
      },
      {
        q: "¿Qué medida inicial es la piedra angular del manejo?",
        options: [
          "Antibiótico de amplio espectro inmediato en todos los casos",
          "Cirugía pancreática urgente",
          "Intervalo de ayuno con líquidos intravenosos y analgesia",
          "Insulina en infusión permanente",
        ],
        answer: 3,
        why: "La pancreatitis aguda leve se trata con ayuno inicial, reposición de líquidos, analgesia y nutrición temprana según tolerancia; solo la litiasis coledociana con colangitis obliga a intervenir por vía endoscópica. El antibiótico no es rutinario.",
      },
    ],
    closure:
      "Pancreatitis aguda biliar: un cálculo migra y obstruye la ampolla, activando enzimas en la glándula. El manejo es de soporte (líquidos, analgesia, nutrición) y, una vez resuelto el episodio, colecistectomía para evitar recurrencias. El calcio bajo y la Grey-Turner anuncian necrosis y gravedad.",
    takeaway:
      "Enzimas digestivas activadas en el lugar equivocado: el páncreas se digiere a sí mismo; el calcio atrapado en la grasa necrótica lo delata.",
    source: "Guyton 12e, cap. 64 · Ross 8e, cap. 16",
  },
  {
    id: "caso-urinario",
    systemId: "urinario",
    title: "El riñón que pide agua",
    vignette:
      "Hombre de 70 años con diarrea intensa de 4 días por gastroenteritis, ingesta muy escasa y micción casi nula en 24 horas. Toma un IECA y un diurético para su hipertensión. Se siente mareado al incorporarse.",
    vitals:
      "PA 96/60 mmHg · FC 110 lpm · FR 18 rpm · T 36.9 °C · Pérdida de peso 4 kg",
    findings: [
      "Mucosas secas, pliegue cutáneo lento, hipotensión ortostática",
      "Creatinina 2.4 mg/dL (basal 0.9), urea muy elevada (relación >20:1)",
      "Sedimento urinario limpio, sin cilindros ni proteinuria",
      "Fracción excretada de sodio <1 %",
    ],
    steps: [
      {
        q: "¿Qué mecanismo reduce la filtración glomerular aquí?",
        options: [
          "Daño tubular con necrosis",
          "Caída de la perfusión renal: baja la presión hidrostática glomerular, pero el glomérulo está íntegro",
          "Obstrucción ureteral por litiasis",
          "Glomerulonefritis con proliferación celular",
        ],
        answer: 1,
        why: "Sin volumen plasmático suficiente no hay presión para filtrar; el riñón está sano y « sediento ». El sedimento limpio y la FENa <1 % lo confirman: no hay necrosis tubular ni proliferación glomerular.",
      },
      {
        q: "¿Qué papel juegan el IECA y el diurético en este cuadro?",
        options: [
          "Ninguno, son inocuos en la deshidratación",
          "Protegen al riñón aumentando la filtración",
          "El diurético aumenta la pérdida de volumen y el IECA impide la vasoconstricción compensadora de la arteriola eferente, agravando la caída de la filtración",
          "Causan directamente necrosis tubular",
        ],
        answer: 3,
        why: "En hipovolemia, la angiotensina II contrae la arteriola eferente para sostener la presión de filtración; el IECA elimina ese salvavidas y el diurético sigue drenando volumen. Son la combinación clásica que precipita la lesión prerrenal.",
      },
      {
        q: "¿Cuál es el tratamiento inicial más apropiado?",
        options: [
          "Hemodiálisis inmediata",
          "Suspender solo el diurético y esperar",
          "Reposición de volumen con cristaloides y suspender temporalmente IECA y diurético",
          "Administrar furosemida para «forzar» la diuresis",
        ],
        answer: 2,
        why: "La lesión prerrenal se revierte reponiendo volumen y retirando los fármacos que la agravan; la diálisis no está indicada sin complicaciones refractarias y forzar diuresis empeora la hipovolemia.",
      },
    ],
    closure:
      "Lesión renal aguda prerrenal por hipovolemia con fármacos precipitantes. La clave fisiológica: filtración depende de presión de perfusión; el riñón sano responde a la reposición de volumen recuperando su función. Si la hipoperfusión se prolonga, la lesión se vuelve tubular y ya no basta con líquidos.",
    takeaway:
      "Urea desproporcionada, sedimento limpio y FENa <1 % = riñón sediento, no riñón dañado: primero volumen, luego culpas.",
    source: "Guyton 12e, cap. 26 y 28 · Ross 8e, cap. 20",
  },
  {
    id: "caso-nervioso",
    systemId: "nervioso",
    title: "La cara que no sonríe de un lado",
    vignette:
      "Mujer de 69 años con hipertensión y fibrilación auricular sin anticoagular. A las 9:00 h, mientras desayuna, su esposo nota que arrastra las palabras y no puede levantar el brazo derecho. La familia la trae al hospital a las 10:15 h.",
    vitals:
      "PA 172/98 mmHg · FC 88 lpm irregular · FR 18 rpm · T 36.7 °C · Glucosa 118 mg/dL",
    findings: [
      "Afasia expresiva, hemiparesia derecha proporcionada, desviación de la comisura bucal",
      "Reflejos osteotendinosos derechos aumentados",
      "TAC simple inicial sin hemorragia",
      "ECG: fibrilación auricular",
    ],
    steps: [
      {
        q: "¿Qué territorio vascular explica el cuadro?",
        options: [
          "Arteria cerebral posterior (occipital)",
          "Arteria cerebelosa inferior (tronco y cerebelo)",
          "Arteria cerebral media izquierda (lenguaje y motor derecho)",
          "Arteria basilar (coma y tetraparesia)",
        ],
        answer: 2,
        why: "Afasia + hemiparesia derecha = hemisferio dominante, territorio de la cerebral media. La posterior da defectos visuales, la basilar afecta tronco y conciencia, y la cerebelosa cursa con ataxia e instabilidad.",
      },
      {
        q: "¿Por qué llega a tiempo pese a que el tejido se infartó en minutos?",
        options: [
          "No llega a tiempo: nada puede hacerse",
          "Existe una zona de penumbra aún viable que la reperfusión puede salvar",
          "El cerebro se regenera en horas",
          "La TAC ya muestra el infarto completo",
        ],
        answer: 0,
        why: "Alrededor del núcleo infartado hay penumbra isquémica: neuronas silentes pero vivas gracias a colaterales. Trombólisis o trombectomía dentro de la ventana pueden rescatarlas; por eso cada minuto cuenta.",
      },
      {
        q: "¿Cuál es la fuente embólica más probable?",
        options: [
          "Endocarditis infecciosa",
          "Placa carotídea ipsilateral",
          "Trombo auricular izquierdo por fibrilación auricular",
          "Arteritis de células gigantes",
        ],
        answer: 1,
        why: "La fibrilación auricular forma trombos en la aurícula izquierda que embolizan a la cerebral media. La placa carotídea también emboliza, pero el ECG irregular sin anticoagulación apunta a la fuente cardiaca.",
      },
    ],
    closure:
      "Evento vascular cerebral isquémico de la arteria cerebral media izquierda, probablemente cardioembólico. La TAC descarta hemorragia y abre la ventana de reperfusión; luego viene la prevención secundaria (anticoagulación en la FA, estatina, antiagregación según el caso). En neurología vascular, el tiempo es cerebro.",
    takeaway:
      "Afasia y hemiparesia opuesta = cerebral media dominante; la penumbra es el tejido que el reloj está robando minuto a minuto.",
    source: "Guyton 12e, cap. 47 y 60 · Moore 9e, cap. 14",
  },
  {
    id: "caso-endocrino",
    systemId: "endocrino",
    title: "Respira hondo y huele a fruta",
    vignette:
      "Joven de 19 años con diabetes tipo 1 que suspendió su insulina por una gastroenteritis. Desde hace 2 días tiene dolor abdominal, sed intensa, micción frecuente y vómitos. Su madre nota que respira profundo y rápido, y que su aliento huele a solvente.",
    vitals:
      "PA 102/64 mmHg · FC 124 lpm · FR 28 rpm profunda · T 36.4 °C · Deshidratación severa",
    findings: [
      "Glucosa 486 mg/dL, cetonas en sangre y orina muy positivas",
      "pH arterial 7.18, bicarbonato 9 mEq/L (acidosis metabólica)",
      "Potasio sérico 5.1 mEq/L pese a pérdidas urinarias",
      "Anión gap elevado",
    ],
    steps: [
      {
        q: "¿Qué cadena metabólica produce las cetonas?",
        options: [
          "Insulina alta → síntesis de glucosa y cetonas",
          "Insulina ausente → lipólisis descontrolada → ácidos grasos al hígado → cetogénesis",
          "Glucagón bajo → glucogenólisis hepática",
          "Cortisol elevado → proteólisis muscular exclusiva",
        ],
        answer: 3,
        why: "Sin insulina, el tejido adiposo libera ácidos grasos sin freno y el hígado los convierte en cuerpos cetónicos ácidos. La insulina alta inhibiría la lipólisis, no la provocaría; el glucagón alto agrava, pero el motor es la insulinopenia.",
      },
      {
        q: "¿Por qué respira profundo y rápido (Kussmaul)?",
        options: [
          "Por edema pulmonar",
          "Para compensar la acidosis metabólica eliminando CO₂",
          "Por dolor abdominal intenso",
          "Por parálisis diafragmática",
        ],
        answer: 0,
        why: "La hiperventilación profunda baja la PaCO₂ y amortigua la acidosis: es compensación respiratoria, no enfermedad pulmonar. El diafragma funciona de más, no de menos.",
      },
      {
        q: "¿Cómo interpretar el potasio sérico «normal-alto»?",
        options: [
          "El potasio corporal total está normal; hay que dar más potasio desde el inicio",
          "El potasio corporal total está deplecionado; la acidosis y la insulinopenia lo desplazan fuera de la célula y al corregirlas caerá",
          "Hay hiperaldosteronismo primario",
          "Es un error de laboratorio",
        ],
        answer: 2,
        why: "La diuresis osmótica vació el potasio total; al entrar insulina y corregirse el pH, el K⁺ vuelve a la célula y el sérico se desploma. Por eso el potasio se vigila y repone durante el tratamiento, no solo al inicio.",
      },
    ],
    closure:
      "Cetoacidosis diabética por omisión de insulina precipitada por gastroenteritis: insulinopenia, cetogénesis, acidosis y deshidratación. El tratamiento combina líquidos, insulina continua, potasio guiado y búsqueda del precipitante. La regla de seguridad: en CAD, el potasio que « se ve » no es el potasio que « hay ».",
    takeaway:
      "Sin insulina no hay freno a la lipólisis: cetonas, acidosis, respiración compensadora y potasio total vacío disfrazado de normal.",
    source: "Guyton 12e, cap. 78 y 79 · Ross 8e, cap. 21",
  },
  {
    id: "caso-reproductor",
    systemId: "reproductor",
    title: "Sangrado con la prueba positiva",
    vignette:
      "Mujer de 29 años con 7 semanas de amenorrea, prueba de embarazo positiva, que acude por dolor en fosa iliaca izquierda de inicio súbito y sangrado vaginal escaso oscuro. Refiere mareo al ponerse de pie. Antecedente de enfermedad inflamatoria pélvica hace 3 años.",
    vitals:
      "PA 94/58 mmHg · FC 118 lpm · FR 20 rpm · T 36.8 °C · Palidez marcada",
    findings: [
      "Dolor a la palpación en fosa iliaca izquierda con signos de irritación peritoneal",
      "β-hCG positiva en 1 800 mUI/mL",
      "Ecografía transvaginal: útero vacío, masa anexial izquierda de 3 cm, líquido libre en Douglas",
      "Hemoglobina en descenso respecto a control previo",
    ],
    steps: [
      {
        q: "¿Dónde se implantó el embarazo?",
        options: [
          "En el endometrio uterino normal",
          "Fuera del útero, más frecuente en la trompa de Falopio",
          "En el ovario",
          "En la cavidad peritoneal libre",
        ],
        answer: 1,
        why: "La ecografía muestra útero vacío con masa anexial y β-hCG positiva: implantación ectópica tubárica, facilitada por el daño tubárico de la enfermedad inflamatoria pélvica previa. Lo ovárico o peritoneal es excepcional.",
      },
      {
        q: "¿Por qué presenta hipotensión y taquicardia?",
        options: [
          "Por sepsis con vasodilatación",
          "Por hemorragia interna tras ruptura tubárica con hemoperitoneo",
          "Por anemia ferropénica crónica",
          "Por embolia pulmonar",
        ],
        answer: 2,
        why: "La trompa rota vierte sangre a la cavidad: hipotensión, taquicardia y signos peritoneales son la tríada de alarma. La sepsis daría fiebre y leucocitosis, no este cuadro agudo con líquido libre.",
      },
      {
        q: "¿Qué conducta es prioritaria en una paciente inestable?",
        options: [
          "Metotrexato y seguimiento ambulatorio",
          "Reanimación, estabilización hemodinámica y cirugía urgente",
          "Esperar a que la β-hCG baje sola",
          "Legrado uterino",
        ],
        answer: 0,
        why: "Con inestabilidad y hemoperitoneo, la prioridad es reanimar y operar (salpingectomía o salpingostomía). El metotrexato solo sirve en ectópicos pequeños, estables, sin ruptura, con β-hCG baja: no es el caso.",
      },
    ],
    closure:
      "Embarazo ectópico tubárico roto: la implantación fuera del útero crece en un tubo sin elasticidad hasta romperse. El manejo agudo es quirúrgico; el metotrexato se reserva para casos seleccionados estables. Toda mujer con amenorrea, dolor pélvico y β-hCG positiva debe tratarse como ectópico hasta demostrar lo contrario.",
    takeaway:
      "β-hCG positiva + dolor anexial + útero vacío = ectópico hasta probar lo contrario; si además hay hipotensión, al quirófano.",
    source: "Moore 9e, cap. 3 · Guyton 12e, cap. 82",
  },
  {
    id: "caso-sentidos",
    systemId: "sentidos",
    title: "Ver menos por los lados",
    vignette:
      "Hombre de 71 años que desde hace años nota que tropieza con muebles y personas fuera de su campo visual, aunque lee bien de frente. Su oftalmólogo midió presión intraocular de 28 mmHg. Antecedentes de hipertensión controlada; padre con « ceguera por glaucoma ».",
    vitals: "PA 138/84 mmHg · FC 72 lpm · FR 16 rpm · Glucosa 104 mg/dL",
    findings: [
      "Campimetría: pérdida bilateral del campo visual periférico (en túnel)",
      "Fondo de ojo: excavación papilar aumentada 0.7",
      "Gonioscopia: ángulo abierto",
      "Agudeza visual central conservada",
    ],
    steps: [
      {
        q: "¿Qué estructura ocular falla en el drenaje del humor acuoso?",
        options: [
          "El conducto nasolagrimal",
          "La malla trabecular en el ángulo iridocorneal",
          "La cápsula del cristalino",
          "El cuerpo ciliar, que deja de producir humor",
        ],
        answer: 0,
        why: "El humor acuoso se produce en el cuerpo ciliar y drena por la malla trabecular al conducto de Schlemm. En el glaucoma de ángulo abierto la malla drena mal y la presión sube; el conducto lagrimal drena lágrimas, no humor.",
      },
      {
        q: "¿Por qué se pierde primero la visión periférica?",
        options: [
          "Porque la retina periférica no tiene conos",
          "Porque la presión daña primero las fibras del nervio óptico que vienen de la retina periférica",
          "Por catarata central",
          "Por degeneración macular",
        ],
        answer: 3,
        why: "La excavación papilar progresa y las fibras periféricas son las más vulnerables: el campo se estrecha en túnel conservando la visión central hasta muy tarde. La retina periférica sí tiene conos (menos que la mácula) y la catarata nublaría el centro.",
      },
      {
        q: "¿Cómo bajan la presión las prostaglandinas oftálmicas?",
        options: [
          "Bloqueando la producción en el cuerpo ciliar",
          "Aumentando el drenaje uveoescleral del humor acuoso",
          "Diluyendo el humor vítreo",
          "Contrayendo la pupila para abrir el ángulo",
        ],
        answer: 1,
        why: "Las prostaglandinas (latanoprost) abren la vía uveoescleral, una ruta alterna de salida del humor, reduciendo la presión sin tocar la producción. Los betabloqueantes oftálmicos sí reducen la producción.",
      },
    ],
    closure:
      "Glaucoma crónico de ángulo abierto: presión intraocular elevada con daño progresivo del nervio óptico y pérdida tubular del campo visual. El tratamiento baja la presión (prostaglandinas, láser o cirugía según el caso) y es de por vida: el daño nervioso ya perdido no se recupera. La presión se mide siempre; el síntoma llega tarde.",
    takeaway:
      "Glaucoma roba primero la periferia y deja el centro para el final: por eso se busca con tonometría y campimetría, no con síntomas.",
    source: "Moore 9e, cap. 7 · Guyton 12e, cap. 50",
  },
];

export const ALL_CASES: ClinicalCase[] = [...CASES, ...CASES_EXTRA];

export const CASES_BY_SYSTEM: Record<string, ClinicalCase[]> = (() => {
  const out: Record<string, ClinicalCase[]> = {};
  for (const c of ALL_CASES) (out[c.systemId] ??= []).push(c);
  return out;
})();

export const CASE_BY_SYSTEM: Record<string, ClinicalCase> = Object.fromEntries(
  ALL_CASES.map((c) => [c.systemId, c]),
);
