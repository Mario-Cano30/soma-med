import type { QuestionBoost } from "../question-enhance";

export const BOOST: Record<string, QuestionBoost> = {
  "msk-q1": {
    simple: "Por el túnel de la muñeca pasa el nervio mediano: cuando se atora, da hormigueo en los primeros dedos.",
    why: "Reconocerlo separa una compresión del mediano (túnel carpiano) de una del cubital (canal de Guyon, dedos 4-5).",
    trap: "El cubital no va por el túnel carpiano: entra a la mano por el canal de Guyon. El radial y el musculocutáneo tampoco.",
    mechanism:
      "El túnel carpiano está delimitado por el retináculo flexor y los huesos del carpo: por él pasan el nervio mediano y los tendones flexores. La compresión produce dolor nocturno, parestesias en el pulgar, índice, medio y mitad del anular, y debilidad de la eminencia tenar.",
    whyNot:
      "El cubital pasa por el canal de Guyon (fuera del túnel) y afecta los dedos 4-5. El radial recorre el dorso del antebrazo (síndrome de Wartenberg en la muñeca). El musculocutáneo inerva el bíceps en el brazo, no llega a la muñeca.",
    keyPoint: "Túnel carpiano = mediano (dedos 1–3.5); Guyon = cubital (dedos 4–5).",
  },
  "msk-q2": {
    simple: "El supraespinoso es el que arranca la subida del brazo; el deltoides toma el relevo después.",
    why: "Lo explica por qué un desgarro del manguito rotador causa dolor al iniciar la abducción antes de los 15–30°.",
    trap: "Infraespinoso y redondo menor rotan hacia afuera; el subescapular hacia adentro. Ninguno inicia la abducción.",
    mechanism:
      "El supraespinoso (manguito rotador) inicia la abducción de los primeros 15–30°, luego el deltoides toma el relevo. Los otros tres del manguito estabilizan la cabeza humeral: infraespinoso y redondo menor rotan externamente, subescapular rota internamente.",
    whyNot:
      "El infraespinoso y el redondo menor son rotadores externos. El subescapular es rotador interno. Solo el supraespinoso abduce inicialmente, y su tendón es el más afectado en el pinzamiento subacromial.",
    keyPoint: "Abducción inicial = supraespinoso; después, deltoides.",
  },
  "msk-q3": {
    simple: "Los osteoclastos son células gigantes que se forman cuando varios monocitos se fusionan.",
    why: "Explica por qué fármacos que frenan el linaje monocito-macrófago (bifosfonatos, denosumab) combaten la pérdida ósea.",
    trap: "Los osteoblastos (mesenquimales) lo contrario: forman hueso. No confundas quién resorbe con quién construye.",
    mechanism:
      "Los osteoclastos son sincitios multinucleados que se forman por fusión de precursores de la línea monocito-macrófago (CFU-GM) bajo RANKL; resorben hueso en lagunas de Howship con bombas de H+ y catepsina K. Los osteoblastos, de origen mesenquimal, forman hueso; los condrocitos forman cartílago.",
    whyNot:
      "Los osteoblastos depositan hueso, no lo resorben. Las células mesenquimales originan osteoblastos, condrocitos y adipocitos, no osteoclastos. Los condrocitos son del cartílago.",
    keyPoint: "Osteoclasto = fusión de monocitos (resorbe). Osteoblasto = mesenquimal (forma).",
  },
  "msk-q4": {
    simple: "En el centro de cada osteona corre el conducto de Havers, con sus vasos y nervios.",
    why: "La osteona es la unidad del hueso compacto: entender su eje explica que el hueso sea un órgano vivo con circulación.",
    trap: "Los conductos de Volkmann conectan los de Havers transversalmente; las lagunas de Howship son excavaciones de resorción.",
    mechanism:
      "El osteón o sistema de Havers es la unidad del hueso compacto: laminillas concéntricas de colágeno mineralizado alrededor del conducto central de Havers, que alberga vasos sanguíneos y nervios. Los conductos de Volkmann lo conectan transversalmente con otros osteones y con el periostio y el endostio; los osteocitos viven en lagunas entre laminillas, comunicados por canalículos.",
    whyNot:
      "Los conductos de Volkmann son transversales y conectan osteones, no ocupan el centro. La línea cementante delimita el borde de un osteón viejo. Las lagunas de Howship son bahías de resorción osteoclástica en el endostio.",
    keyPoint: "Centro del osteón = conducto de Havers (vasos y nervios); Volkmann conecta.",
  },
  "msk-q5": {
    simple: "El calcio se une a la troponina C y corre a la tropomiosina para que la miosina atrape a la actina.",
    why: "Es el interruptor de la contracción esquelética: sin Ca²⁺ no hay puentes cruzados.",
    trap: "La calmodulina es el sensor de calcio del músculo liso, no del esquelético. La tropomiosina no une calcio: la mueve.",
    mechanism:
      "El potencial de acción libera Ca²⁺ del retículo sarcoplásmico: el Ca²⁺ se une a la troponina C, el complejo troponina-tropomiosina se desplaza y expone los sitios de unión para la miosina en la actina F, permitiendo los puentes cruzados y el ciclo de contracción con ATP.",
    whyNot:
      "La tropomiosina bloquea los sitios de unión y es movida por la troponina, no el receptor de calcio. La miosina es la proteína motora. La calmodulina es el mediador en el músculo liso (y en múltiples células), no en el esquelético.",
    keyPoint: "Ca²⁺ → troponina C → desplaza tropomiosina → miosina-actina.",
  },
  "msk-q6": {
    simple: "Durante la contracción, la banda A (donde está la miosina) no cambia: solo se desliza la actina.",
    why: "Es la evidencia de la teoría del filamento deslizante: los filamentos no se acortan, se deslizan.",
    trap: "La banda I y la zona H sí se acortan; la distancia entre líneas Z también disminuye.",
    mechanism:
      "Según la teoría de Huxley, los filamentos de actina se deslizan sobre los de miosina: la banda A (longitud de los filamentos gruesos de miosina) permanece constante, mientras la banda I (solo actina) y la zona H (solo miosina) se estrechan y los discos Z se acercan.",
    whyNot:
      "La banda I se acorta al solaparse más actina. La zona H casi desaparece. La distancia entre líneas Z se reduce (el sarcómero se acorta). Solo la banda A conserva su longitud.",
    keyPoint: "Se acorta: banda I, zona H y sarcómero. Constante: banda A (miosina).",
  },
  "msk-q7": {
    mechanism:
      "El ligamento cruzado anterior (LCA) frena la traslación anterior de la tibia sobre el fémur (y limita la rotación interna). En la prueba del cajón anterior, con la rodilla flexionada ~90°, se tracciona la tibia hacia adelante: un desplazamiento excesivo respecto al lado sano indica lesión del LCA.",
    whyNot:
      "El cruzado posterior se explora con el cajón posterior (desplazamiento de la tibia hacia atrás). Los colaterales se exploran con estrés varo/valgo en extensión (o a 30°), no con el cajón anterior. El cajón anterior evalúa el LCA.",
    keyPoint: "Cajón anterior = LCA; cajón posterior = LCP; colaterales = estrés valgo/varo.",
  },
  "msk-q8": {
    mechanism:
      "En una hernia posterolateral del disco L5-S1 se comprime la raíz que desciende hacia el conducto: S1 (la raíz saliente de L5 sale más arriba por el agujero de L5). S1 irradia por la cara posterior del muslo y pierna hasta el borde lateral del pie, con pérdida del reflejo aquíleo y debilidad de la flexión plantar. En L4-L5 se comprime L5 (dorso del pie, extensor largo de los dedos, sin reflejo propio).",
    whyNot:
      "L4 se afecta típicamente en hernias L3-L4 (reflejo rotuliano, cara anterior del muslo). L5 corresponde a L4-L5. S2 es demasiado inferior para este nivel y no tiene un reflejo explorable estándar. El disco L5-S1 atrapa S1.",
    keyPoint: "Hernia L5-S1 → S1 (reflejo aquíleo, borde lateral del pie). L4-L5 → L5 (dorso del pie).",
  },
  "msk-q9": {
    mechanism:
      "El fibrocartílago (fibroso) combina colágeno tipo I y II, condrocitos en hileras entre haces gruesos, y NO tiene pericondrio (a diferencia del hialino y el elástico): resiste tracción y compresión. Se localiza en discos intervertebrales, sínfisis del pubis, meniscos y tendones (inserción).",
    whyNot:
      "El pericondrio en ambas caras es del hialino. Las fibras elásticas abundantes definen al elástico. Las osteonas con laminillas concéntricas son del hueso, no de un cartílago.",
    keyPoint: "Fibrocartílago: colágeno I + II, hileras de condrocitos, SIN pericondrio.",
  },
  "msk-q10": {
    mechanism:
      "Los huesos planos del cráneo, la mandíbula y parte de la clavícula se forman por osificación intramembranosa: condensaciones de mesénquima se diferencian directamente en osteoblastos que depositan osteoide y forman espículas óseas, sin molde cartilaginoso. Es el tipo de osificación que permite el crecimiento de la bóveda craneal en la vida fetal y posnatal, con las suturas entre placas.",
    whyNot:
      "La osificación endocondral (con molde de cartílago y centro secundario) forma huesos largos y cortos, y las vértebras. Aponer cartílago elástico sobre el periostio no describe la formación craneal.",
    keyPoint: "Bóveda craneal = intramembranosa (directo del mesénquima, sin molde cartilaginoso).",
  },
  "msk-q11": {
    mechanism:
      "En el ciclo de puentes cruzados: la miosina unida a actina es el estado de rigidez relativa; la unión de una nueva molécula de ATP a la cabeza de miosina reduce su afinidad por la actina y la separa. Luego la hidrólisis del ATP «amartilla» la cabeza, lista para el siguiente golpe de fuerza, que se dispara cuando hay Ca²⁺ y fosfato liberado.",
    whyNot:
      "El Ca²⁺ unido a la troponina C expone los sitios de actina, pero no separa la cabeza unida. La hidrólisis del ATP ocurre DESPUÉS de la separación y prepara el siguiente ciclo. La reabsorción de Ca²⁺ al retículo relaja el músculo, pero no rompe directamente el puente.",
    keyPoint: "El ATP entrante separa la miosina de la actina; su hidrólisis la vuelve a amartillar.",
  },
  "msk-q12": {
    mechanism:
      "Las fibras tipo I (lentas, oxidativas, rojas) tienen muchas mitocondrias y mioglobina, capilares abundantes, contracción lenta y alta resistencia a la fatiga: sostienen la postura y la resistencia aeróbica. Las tipo II (rápidas, glucolíticas, blancas) tienen menos mitocondrias, más glucógeno y se fatigan pronto para esfuerzos explosivos. Se reclutan según el esfuerzo: primero las I.",
    whyNot:
      "Diámetro grande con pocas mitocondrias y fatiga rápida describe a las tipo II. Metabolismo glucolítico y reclutamiento explosivo también son tipo II. Las tipo I son pequeñas, oxidativas y resistentes.",
    keyPoint: "Tipo I = roja, oxidativa, incansable (postura). Tipo II = blanca, glucolítica, explosiva y fatigable.",
  },
  "msk-q13": {
    mechanism:
      "La PTH, ante hipocalcemia, eleva el calcio plasmático: resorción ósea indirecta (induce RANKL en osteoblastos y reduce OPG para activar osteoclastos), reabsorción renal de calcio aumentada (y excreción de fósforo), y activación de la 1α-hidroxilasa renal que forma calcitriol, con lo que aumenta la absorción intestinal de calcio. La calcitonina hace lo opuesto.",
    whyNot:
      "Disminuir el calcio sería el efecto de la calcitonina, no de la PTH. La PTH sí afecta el fósforo (lo excreta) y no solo eso. Estimular la calcitonina contradiría su función. Solo la resorción ósea indirecta + reabsorción renal + vitamina D describe bien el efecto neto.",
    keyPoint: "PTH = sube calcio: hueso (vía RANKL) + riñón (reabsorbe) + vitamina D (intestino).",
  },
  "msk-q14": {
    mechanism:
      "En la fractura del cuello femoral se desgarran las arterias circunflejas mediales (y los vasos retinaculares que ascienden por el cuello), que aportan la mayor parte del riego de la cabeza femoral. La interrupción produce necrosis avascular (osteonecrosis) de la cabeza, con colapso y necesidad de prótesis. El acortamiento y la rotación externa del miembro son la presentación típica de fractura desplazada.",
    whyNot:
      "El nervio ciático puede lesionarse en algunas fracturas o luxaciones, pero no explica la necrosis femoral. El síndrome de los escalenos es otra entidad (costilla cervical). La luxación posterior de cadera (riñón: pierna flexionada, aducida y rotada internamente) es otra lesión.",
    keyPoint: "Fractura de cuello femoral → circunfleja medial rota → necrosis avascular de la cabeza.",
  },
  "msk-q15": {
    mechanism:
      "El síndrome compartimental ocurre cuando la presión dentro de la fascia cerrada supera la presión de perfusión: isquemia de músculo y nervio. Signos tempranos: dolor desproporcionado que no cede, empeora con el estiramiento pasivo, parestesias y dolor con la palpación tensa. El pulso distal puede persistir (la arteria mayor mantiene pulso aunque el flujo capilar esté comprometido): por eso no se espera su pérdida. Tratamiento: fasciotomía urgente.",
    whyNot:
      "Observar con pulso distal conservado es un error mortal: el pulso no descarta el síndrome. Elevar el miembro reduce la perfusión arterial (baja la presión de perfusión). Inmovilizar y esperar 24 h con dolor isquémico arriesga necrosis. La conducta es descompresión quirúrgica inmediata.",
    keyPoint: "Dolor desproporcionado + estiramiento pasivo doloroso = síndrome compartimental → fasciotomía.",
  },
  "msk-q16": {
    mechanism:
      "Un T-score ≤ −2.5 en columna, cadera total o cuello femoral define osteoporosis (densitometría DXA), independientemente de fracturas. Los bifosfonatos inhiben a los osteoclastos (vía RANKL / resorción) y reducen el riesgo de fractura; además se corrige calcio y vitamina D y se hace ejercicio de carga. En la osteomalacia, en cambio, hay osteoide no mineralizado por déficit de vitamina D.",
    whyNot:
      "Osteopenia sería un T-score entre −1 y −2.5: este paciente está por debajo. La osteomalacia tiene mineralización defectuosa (dolor óseo difuso, pseudo-fracturas), no solo masa baja. Y decir que calcio/vitamina D son insuficientes como único tratamiento ignora el antirresortivo indicado con fracturas o T-score bajo.",
    keyPoint: "T-score ≤ −2.5 = osteoporosis: bifosfonato (frena osteoclastos) + calcio + vitamina D.",
  },
  "h-q21_1": {
    mechanism:
      "Los mastocitos (células cebadas) son células residentes del tejido conectivo con gránulos basófilos repletos de histamina, heparina y factores quimiotácticos: se degranulan ante IgE y participan en la respuesta alérgica inmediata y en la inflamación. Los fibrocitos están en reposo, las células plasmáticas fabrican anticuerpos y los adipocitos almacenan grasa: ninguno tiene ese perfil de gránulos.",
    whyNot:
      "Los fibrocitos no tienen gránulos ricos en histamina: son células sintetizadoras quiescentes. Las células plasmáticas son basófilas por el RER, no por gránulos de histamina. Los adipocitos son células de almacenamiento lipídico.",
    keyPoint: "Gránulos basófilos con histamina y heparina = mastocito (alergia e inflamación).",
  },
  "h-q21_2": {
    mechanism:
      "El colágeno tipo I es el más abundante: fibras gruesas en hueso, tendón, ligamento y dermis. El tipo III forma las fibras reticulares (finas argirófilas) del estroma de órganos linfoides y hematopoyéticos, y del tejido conectivo laxo. El tipo II es del cartílago hialino y el IV de la lámina basal.",
    whyNot:
      "Tipo IV no está en el hueso (es lámina basal) y tipo I no la lámina basal. Tipo II es cartílago, no dermis. Tipo III no forma el tendón (eso es el I). La combinación correcta es I grueso + III reticular.",
    keyPoint: "I = grueso y resistente (hueso, tendón, dermis). III = reticular (estroma linfoide). II = cartílago. IV = lámina basal.",
  },
  "h-q21_3": {
    mechanism:
      "El tejido conectivo laxo (areolar) tiene abundante sustancia fundamental hidratada, células variadas y fibras colágenas delgadas y laxas dispersas: forma la lámina propia bajo los epitelios y envuelve vasos y nervios. Sirve de soporte y de medio para la difusión y las células inmunes.",
    whyNot:
      "Haces gruesos de colágeno I paralelos describen el denso regular. Matriz calcificada con hidroxiapatita es hueso. El cordón umbilical es tejido mucoso (gelatina de Wharton), no laxo típico.",
    keyPoint: "Laxo = sustancia fundamental + células + fibras sueltas; está bajo epitelios y alrededor de vasos.",
  },
  "h-q21_4": {
    mechanism:
      "El denso regular se encuentra en tendones, ligamentos y aponeurosis: haces de colágeno I compactos y paralelos a la dirección de la fuerza tensil, con tendinocitos comprimidos en hileras. El denso irregular (dermis reticular, cápsulas) tiene haces en múltiples direcciones para resistir fuerzas en distintos sentidos.",
    whyNot:
      "La dermis reticular y las cápsulas son denso irregular. El cordón umbilical es mucoso. La submucosa intestinal es laxo-densa con mezcla. Solo tendones, ligamentos y aponeurosis son denso regular con haces paralelos.",
    keyPoint: "Denso regular = haces paralelos (tendón). Denso irregular = haces cruzados (dermis).",
  },
  "h-q21_5": {
    mechanism:
      "El adiposo pardo (multilocular) tiene múltiples gotitas lipídicas, núcleo central, muchas mitocondrias con UCP1/termogenina que desacoplan la fosforilación oxidativa y generan calor: abundante en fetos y recién nacidos (termorregulación). El blanco (unilocular) guarda energía en una sola gota y desplaza el núcleo; en el adulto ~20% del peso.",
    whyNot:
      "Una sola gota gigante es el blanco, no el pardo. El blanco no produce exclusivamente calor: casi no lo produce. El pardo no es el 50% del peso corporal: es una fracción pequeña en el adulto.",
    keyPoint: "Pardo = multilocular + mitocondrias + UCP1 (calor). Blanco = unilocular (energía).",
  },
  "h-q21_6": {
    mechanism:
      "El ácido hialurónico (hialuronano) es el único GAG no sulfatado y sin centro proteico covalente: cadena larga de disacáridos repetidos del que se ensamblan los proteoglucanos (como el agrecano) por proteínas de enlace, reteniendo agua y dando turgencia y lubricación a la matriz.",
    whyNot:
      "Condroitín sulfato, queratán sulfato y heparán sulfato están sulfatados y unidos covalentemente a un centro proteico (son proteoglucanos). Solo el hialuronano es libre y no sulfatado.",
    keyPoint: "Hialuronano: GAG libre, sin sulfato ni centro proteico (jalea de la matriz).",
  },
  "h-q21_7": {
    mechanism:
      "El laxo se ve «abierto y celular»: espacios claros hidratados, células variadas y fibras finas dispersas. El denso regular se ve como ondas rosadas paralelas y compactas de colágeno con núcleos de tendinocitos comprimidos en hileras. La densidad de colágeno y la orientación marcan la diferencia.",
    whyNot:
      "El laxo no es solo colágeno paralelo: tiene variedad de células y fibras sueltas. Ambos no tienen la misma densidad: por eso se llaman laxo y denso. El denso regular forma tendones, no la lámina propia (esa es laxo).",
    keyPoint: "Laxo = abierto y celular; denso regular = compacto y paralelo.",
  },
  "h-q21_8": {
    mechanism:
      "En H&E de rutina con parafina, los solventes (xilol, alcoholes) disuelven la única gota de triglicéridos del adipocito: queda un espacio claro vacío con el núcleo aplastado en el borde, como un anillo de sello. Para conservar el lípido se usan cortes por congelación con Sudán o tetraóxido de osmio.",
    whyNot:
      "No están llenos de aire: estaban llenos de grasa que se disolvió. No son de agua: el lípido es hidrofóbico. Y sí tienen membrana plasmática: de ahí el borde del anillo.",
    keyPoint: "Anillo de sello = triglicéridos disueltos por xilol; para verlos: congelación + Sudán",
  },
  "h-q21_9": {
    mechanism:
      "La célula plasmática es una fábrica de inmunoglobulinas: ovoide, citoplasma muy basófilo (RER), núcleo excéntrico con cromatina en «rueda de carreta» y halo claro perinuclear (Golgi en imagen negativa). El fibroblasto es alargado/fusiforme, con núcleo oval entre fibras colágenas. La basofilia intensa y el halo nucleus son la clave diferencial.",
    whyNot:
      "Multinucleada en laguna es el osteoclasto o una célula gigante. Gránulos naranja es eosinófilo. Y no tienen el mismo aspecto: la plasmática es redondeada con halo; el fibroblasto alargado.",
    keyPoint: "Plasmática = rueda de carreta + halo de Golgi + RER basófilo. Fibroblasto = fusiforme entre fibras.",
  },
  "h-q21_10": {
    mechanism:
      "La vitamina C (ácido ascórbico) es cofactor de la prolil y lisil hidroxilasa en el RER: hidroxila prolina y lisina del procolágeno, con lo que se estabilizan los puentes de hidrógeno de la triple hélice. Sin hidroxilación, el procolágeno es inestable y no se secreta: paredes de vasos frágiles (sangrado gingival, petequias) y mala cicatrización.",
    whyNot:
      "La vitamina C no rompe el ácido hialurónico ni actúa sobre mastocitos. No es el 50% de la tropoelastina. Su papel es la hidroxilación del colágeno.",
    keyPoint: "Escorbuto = sin hidroxiprolina → triple hélice inestable → vasos frágiles y mala cicatriz.",
  },
  "h-q21_11": {
    mechanism:
      "El adiposo pardo expresa UCP1 (termogenina) en la membrana mitocondrial interna: desacopla el gradiente de protones de la ATP sintasa, permitiendo que los protones reingresen a la matriz sin producir ATP y disipando la energía en calor. Típico de fetos y recién nacidos para termorregulación.",
    whyNot:
      "El pardo tiene MÁS mitocondrias que el blanco, no menos. No es la gota única (esa es el blanco) la que produce calor. Y no secreta hormona tiroidea directamente: responde a ella y al simpático.",
    keyPoint: "Pardo calienta porque UCP1 desacopla la mitocondria: protones → calor sin ATP.",
  },
  "h-q21_12": {
    trap: "No es la síntesis de elastina ni la degranulación de mastocitos: el escorbuto pega en la hidroxilación del colágeno (también afecta la carnitina y catecolaminas, pero lo dominante es el colágeno).",
    mechanism:
      "La vitamina C es cofactor de la prolil y lisil hidroxilasa: sin hidroxiprolina no hay puentes de hidrógeno estables en la triple hélice de procolágeno, que queda inestable y no se secreta. Resultado: paredes vasculares frágiles (sangrado), encías sangrantes y heridas que no cicatrizan porque la matriz de colágeno es defectuosa.",
    whyNot:
      "No altera la síntesis de ácido hialurónico como mecanismo principal. No es la degranulación de histamina de los mastocitos. No es el ensamblaje de elastina por adipocitos. La vía afectada es la hidroxilación del colágeno en el RER.",
    keyPoint: "Escorbuto: menos hidroxiprolina → menos triple hélice estable → fragilidad y mala cicatriz.",
  },
  "h-q21_13": {
    trap: "El mastocito del tejido conectivo es el primo del basófilo circulante: mismos mediadores, distinta residencia.",
    mechanism:
      "En la hipersensibilidad tipo I, el alérgeno entrecruza IgE unida a FcεRI en la superficie del mastocito del tejido conectivo: se degranula y libera histamina, heparina, leucotrienos y factores quimiotácticos que producen vasodilatación, aumento de la permeabilidad, broncoconstricción y edema. Es el mecanismo de la rinitis alérgica, el asma atópico y la anafilaxia.",
    whyNot:
      "El fibroblasto no tiene IgE ni libera histamina. El condrocito es de cartílago. El adipocito almacena grasa. Solo el mastocito degranula en la alergia inmediata.",
    keyPoint: "Alergia tipo I = mastocito + IgE → histamina → vasodilatación y permeabilidad.",
  },
  "h-q22_1": {
    mechanism:
      "El cartílago es avascular y más del 95% de su volumen es matriz extracelular: 60–80% agua retenida por las cargas negativas del agrecano (proteoglucano de ~250 kDa con condroitín y queratán sulfato) unido al hialuronano, reforzada por la red de colágeno tipo II. Esa hidratación le da turgencia y resistencia a la compresión.",
    whyNot:
      "10% de agua con osteocalcina describe hueso, no cartílago. 95% fibras elásticas y 5% agua es el elástico exagerado. El cartílago sí tiene proteoglucanos: el agrecano es su proteoglucano mayor.",
    keyPoint: "Cartílago: 60–80% agua + agrecano sobre hialuronano + colágeno II.",
  },
  "h-q22_2": {
    mechanism:
      "Alrededor de cada laguna condrocítica está la matriz capsular (pericelular), intensamente teñida, rica en colágeno VI y proteoglucanos sulfatados; luego la territorial y al final la interterritorial, más pobre en proteoglucanos y mezclada con pericondrio fibroso externo o lámina reticular según la región.",
    whyNot:
      "La matriz interterritorial está lejos del condrocito y es menos teñida. El pericondrio es la envoltura externa del cartílago, no la matriz pericelular. La lámina reticular no es parte del cartílago hialino.",
    keyPoint: "Rodea la laguna: matriz capsular (pericelular), la más teñida.",
  },
  "h-q22_3": {
    mechanism:
      "El cartílago hialino tiene pericondrio (fibroso externo y condrogénico interno) para nutrirse por difusión, EXCEPTO el cartílago articular de las articulaciones sinoviales: al carecer de pericondrio, se nutre del líquido sinovial por difusión mecánica. Eso también explica su mínima capacidad de reparación.",
    whyNot:
      "Los anillos traqueales, cartílagos costales, laringe y tabique nasal tienen pericondrio. Solo la superficie articular lo pierde (y por eso repara mal).",
    keyPoint: "Hialino sin pericondrio = cartílago articular (se nutre del líquido sinovial).",
  },
  "h-q22_4": {
    mechanism:
      "El cartílago elástico combina colágeno II con una densa red de fibras y láminas elásticas (orceína): se encuentra en el pabellón auricular, conducto auditivo externo, trompa de Eustaquio y epiglotis, y siempre tiene pericondrio. Puede flexionarse y recuperar su forma.",
    whyNot:
      "Discos intervertebrales y sínfisis del pubis son fibrocartílago. Tráquea y bronquios son hialino. Las superficies articulares son hialino sin pericondrio.",
    keyPoint: "Elástico = oreja, conducto auditivo, Eustaquio, epiglotis (flexible y con pericondrio).",
  },
  "h-q22_5": {
    mechanism:
      "El fibrocartílago mezcla tejido conectivo denso y cartílago hialino: carece de pericondrio, contiene colágeno tipo I y II, y sus condrocitos se alinean en hileras entre haces gruesos de colágeno. Resiste compresión y tracción: discos intervertebrales, sínfisis del pubis y meniscos.",
    whyNot:
      "Un pericondrio grueso con matriz basófila homogénea describe hialino. El fibrocartílago es menos basófilo, más acidófilo por el colágeno I. Formar el esqueleto fetal es del hialino.",
    keyPoint: "Fibrocartílago: colágeno I + II, hileras de condrocitos, sin pericondrio (discos, sínfisis, meniscos).",
  },
  "h-q22_6": {
    mechanism:
      "Crecimiento intersticial: división mitótica de condrocitos dentro de sus lagunas formando grupos isógenos (desde dentro). Crecimiento por aposición: diferenciación de condroblastos de la capa condrogénica del pericondrio (desde fuera). Ambos se combinan en el cartílago en crecimiento.",
    whyNot:
      "Intersticial no viene del periostio (eso sería aposición desde pericondrio). Ninguno ocurre exclusivamente en fibrocartílago (ese casi no crece). La invasión de capilares no es crecimiento de cartílago: el cartílago es avascular.",
    keyPoint: "Intersticial = mitosis adentro (grupos isógenos). Aposición = condroblastos del pericondrio.",
  },
  "h-q22_7": {
    mechanism:
      "Al microscopio: el hialino tiene matriz homogénea lisa azulada («vidrio esmerilado») con grupos isógenos y pericondrio; el elástico muestra una red densa y oscura de fibras elásticas con orceína; el fibrocartílago, haces gruesos de colágeno I acidófilo con condrocitos en hileras y sin pericondrio.",
    whyNot:
      "El hialino tiene pericondrio (excepto en la superficie articular) y no haces rojos gruesos. El elástico sí suele tener pericondrio. Y todos tienen condrocitos en lagunas: eso los define como cartílago.",
    keyPoint: "Hialino liso y basófilo · elástico con red negra · fibrocartílago en bandas con hileras.",
  },
  "h-q22_8": {
    mechanism:
      "Los grupos isógenos son clones hijos de un condrocito que se dividió por mitosis dentro de su laguna y estiró la matriz territorial a su alrededor: evidencia directa del crecimiento intersticial. Se ven 2–4 células cercanas rodeadas por una matriz más intensa.",
    whyNot:
      "Las osteonas son hueso, no cartílago. Los corpúsculos de Hassall son tímicos. Los senos de Rokitansky-Aschoff son de la vesícula biliar.",
    keyPoint: "Grupo isógeno = clon de condrocitos = crecimiento intersticial.",
  },
  "h-q22_9": {
    mechanism:
      "El cartílago es avascular: se nutre solo por difusión desde los vasos del pericondrio o el líquido sinovial a través de su gel hidratado (60–80% agua, agrecano). Por eso repara lento. En la osificación endocondral, al calcificarse la matriz se bloquea la difusión: los condrocitos mueren y dejan túneles para vasos y osteoblastos.",
    whyNot:
      "El cartílago no tiene «demasiadas arterias»: no tiene ninguna. No se nutre por capilares internos. Y los condrocitos sí necesitan oxígeno (aunque poco y por difusión).",
    keyPoint: "Avascular → difusión lenta → repara mal; matriz calcificada → sin difusión → condrocitos mueren.",
  },
  "h-q22_10": {
    mechanism:
      "El agrecano tiene numerosas cargas negativas (sulfato y carboxilo de condroitín y queratán sulfato) que atraen cationes Na+ y agua: la presión osmótica de turgencia resiste la compresión, contenida por la red de colágeno II. Es un gel osmótico: al comprimirse, el agua empuja de vuelta.",
    whyNot:
      "El cartílago no forma cristales de hidroxiapatita (eso es hueso mineralizado). No contiene capilares. No sustituye los proteoglucanos por haces: los tiene abundantes.",
    keyPoint: "Agrecano cargado (−) atrae agua → presión osmótica → resiste la compresión.",
  },
  "h-q22_11": {
    mechanism:
      "El cartílago articular es avascular, carece de pericondrio (fuente de células condrogénicas) y sus condrocitos maduros proliferan muy poco: la reparación es mínima y lo que se forma es fibrocartílago cicatricial mecánicamente inferior. Por eso las lesiones osteocondrales tienden a la artrosis.",
    whyNot:
      "Los osteoclastos no destruyen automáticamente el cartílago. El exceso de fibras elásticas no es el problema del hialino. Los vasos linfáticos intrínsecos no existen en el cartílago.",
    keyPoint: "Sin pericondrio ni vasos, el cartílago articular apenas repara: cicatriz fibrosa inferior.",
  },
  "h-q22_12": {
    trap: "El cartílago articular no tiene colágeno I mineralizado ni miocitos: aguanta por turgencia osmótica del agrecano + colágeno II.",
    mechanism:
      "La matriz rica en agrecano retiene agua (turgencia osmótica) que resiste la compresión, y las fibrillas de colágeno II resisten la expansión durante cargas repetidas. Pero es avascular y carece de pericondrio en la superficie articular: la reparación es mínima. Es un tejido diseñado para soportar, no para regenerarse.",
    whyNot:
      "No contiene colágeno I mineralizado. No tiene miocitos contráctiles que bombeen líquido. Los condrocitos no se dividen por meiosis (mitosis limitada). El equilibrio aguante/reparación nula es la paradoja del cartílago articular.",
    keyPoint: "Aguanta por osmolaridad del agrecano; no repara por avascular y sin pericondrio.",
  },
  "h-q22_13": {
    trap: "El intersticial y el de aposición no dependen de osteoclastos ni de hueso: ambos son mecanismos propios del cartílago.",
    mechanism:
      "El crecimiento intersticial expande el cartílago desde adentro por mitosis de condrocitos dentro de sus lagunas (grupos isógenos), típico del cartílago joven y de la placa epifisaria; el de aposición añade cartílago nuevo desde la capa condrogénica interna del pericondrio, en la superficie.",
    whyNot:
      "El intersticial no ocurre solo en hueso compacto: es cartilaginoso. No depende de osteoclastos. Y no ambos dependen exclusivamente de cartílago hialino: el de aposición requiere pericondrio (y el articular no lo tiene).",
    keyPoint: "Intersticial = adentro por mitosis; aposición = superficie del pericondrio.",
  },
  "h-q18_1": {
    mechanism:
      "El osteoclasto es multinucleado (hasta 50 núcleos), de origen hematopoyético (CFU-GM de la línea monocito-macrófago), y resorbe hueso en lagunas de Howship mediante H+-ATPasa y catepsina K. Los osteocitos (95% de las células óseas) mantienen la matriz y sensan tensión; los osteoblastos sintetizan osteoide; las osteoprogenitoras del periostio originan osteoblastos.",
    whyNot:
      "El osteocito es la célula más abundante y madura, pero no multinucleada ni resorbedora. El osteoblasto forma hueso. Las osteoprogenitoras son progenitoras mesenquimales. Solo el osteoclasto fusiona de progenitores hematopoyéticos.",
    keyPoint: "Osteoclasto = fusión hematopoyética, multinucleado, resorbe (lagunas de Howship).",
  },
  "h-q18_2": {
    mechanism:
      "Los conductos de Havers corren longitudinalmente por el eje de cada osteona; los de Volkmann los conectan transversal u oblicuamente entre sí y con el periostio y el endostio, llevando vasos y nervios. Así el hueso compacto tiene una red vascular continua.",
    whyNot:
      "Los conductos de Schlemm son del ojo (drenaje del humor acuoso). Los canalículos calcóforos no existen como tal (los canalículos alojan prolongaciones de osteocitos). Los senos venosos trabeculares son del bazo. Los perforantes de Volkmann son la respuesta.",
    keyPoint: "Havers = longitudinal; Volkmann = transversal, conecta osteones y superficies.",
  },
  "h-q18_3": {
    mechanism:
      "El hueso maduro (secundario/laminar) organiza el colágeno I en laminillas concéntricas (osteonas o sistemas de Havers), circunferenciales (externa e interna) e intersticiales (restos de osteonas viejas), con mayor mineralización y resistencia. El inmaduro (primario/entretejido) tiene fibras desordenadas, más células por volumen y menos mineralización: propio del feto y de la reparación rápida.",
    whyNot:
      "El hueso maduro sí tiene osteocitos y sistema de Havers. El primario no tiene más calcio: al contrario, está menos mineralizado. El esponjoso maduro tiene trabéculas con hueso laminar, no solo otra cosa.",
    keyPoint: "Maduro = laminillas organizadas en osteonas; inmaduro = fibras desordenadas (fetal, reparación).",
  },
  "h-q18_4": {
    mechanism:
      "Los osteocitos extienden prolongaciones por canalículos que irradian desde el conducto de Havers hasta las lagunas más externas, conectadas por uniones de hendidura (nexus). Por ahí difunden nutrientes y señales mecánicas desde los vasos del conducto: la red canalicular es el «sistema circulatorio» del hueso compacto.",
    whyNot:
      "No hay difusión directa a través de la hidroxiapatita: la matriz mineral es impermeable. Los osteocitos no fagocitan eritrocitos. No hay vasos linfáticos en cada laguna.",
    keyPoint: "Canalículos + nexus llevan nutrientes de Havers a todos los osteocitos.",
  },
  "h-q18_5": {
    mechanism:
      "En el disco epifisario, hacia la diáfisis, las 5 zonas en orden son: cartílago de reserva (reposo) → proliferación (pilas de monedas) → hipertrofia (condrocitos hinchados) → calcificación (matriz mineralizada, condrocitos mueren) → osificación (vasos y osteoblastos depositan hueso sobre el andamio calcificado). Es el mecanismo del crecimiento longitudinal del hueso.",
    whyNot:
      "Invertir el orden rompe la lógica de maduración. Ni la intramembranosa ni el pericondrio forman parte de esta secuencia del disco. La secuencia correcta empieza en reserva y termina en osificación hacia la diáfisis.",
    keyPoint: "Reserva → proliferación → hipertrofia → calcificación → osificación.",
  },
  "h-q18_6": {
    mechanism:
      "El eje RANK/RANKL/OPG regula la osteoclastogénesis: RANKL de osteoblastos se une a RANK en preosteoclastos y los activa; la OPG es un receptor señuelo soluble que se une a RANKL y lo neutraliza, frenando la maduración y activación de osteoclastos. La proporción RANKL/OPG decide si predomina formación o resorción.",
    whyNot:
      "La OPG no estimula directamente a los osteoclastos: los frena al secuestrar RANKL. No convierte osteocitos en condrocitos ni destruye la hidroxiapatita: los osteoclastos hacen la resorción.",
    keyPoint: "OPG = señuelo que atrapa RANKL → menos osteoclastos → menos resorción.",
  },
  "h-q18_7": {
    mechanism:
      "La osteona se ve como un tronco de árbol: centro oscuro = conducto de Havers con vasos y nervios; anillos concéntricos = laminillas óseas; cavidades oscuras dispersas = lagunas con osteocitos, comunicadas por canalículos.",
    whyNot:
      "El conducto de Volkmann es transversal, no el centro concéntrico. Un grupo isógeno es cartílago. Una fibra muscular tiene estriaciones y múltiples núcleos periféricos, no laminillas concéntricas.",
    keyPoint: "Osteona: Havers al centro, laminillas en anillos, lagunas de osteocitos con canalículos.",
  },
  "h-q18_8": {
    mechanism:
      "El cartílago no se transforma en hueso directamente: sirve de andamio temporal. En la zona de hipertrofia los condrocitos se hinchan, secretan VEGF y calcifican la matriz; al morir por falta de difusión dejan túneles calcificados donde penetran vasos y osteoblastos que depositan osteoide sobre el andamio calcificado (osificación endocondral).",
    whyNot:
      "Los condrocitos no se transforman directamente en hueso: mueren. Los osteoclastos no fabrican colágeno II (eso es del cartílago). El periostio no destruye el hueso en esta secuencia: forma el collar óseo alrededor.",
    keyPoint: "El cartílago calcifica y muere; los vasos y osteoblastos invaden y depositan hueso encima.",
  },
  "h-q18_9": {
    mechanism:
      "Las trabéculas son láminas delgadas inmersas en médula ósea vascularizada: sus osteocitos se nutren por canalículos que se abren directamente a la superficie trabecular (endostio) bañada por la médula, sin necesidad de conductos de Havers. Eso hace al esponjoso metabólicamente más activo y sensible a cambios de calcio.",
    whyNot:
      "El esponjoso no carece de osteocitos. No está hecho de cartílago: es hueso laminar. No recibe sangre por conductos de Schlemm (eso es el ojo).",
    keyPoint: "Trabéculas delgadas + médula vascular: canalículos al endostio, sin osteonas.",
  },
  "h-q18_10": {
    mechanism:
      "La PTH estimula indirectamente la resorción: se une a receptores en osteoblastos, induce RANKL y baja OPG → activa osteoclastos → libera Ca2+ y sube la calcemia. La calcitonina, por el contrario, inhibe directamente a los osteoclastos y reduce la resorción, bajando el calcio. Los osteoclastos no tienen receptor directo de PTH: el osteoblasto es el intermediario.",
    whyNot:
      "La PTH no bloquea al osteoclasto directamente: lo activa vía osteoblasto. Ambas hormonas no estimulan al osteoclasto: la calcitonina lo inhibe. Y los osteoclastos no tienen receptores directos de PTH (por eso hay que pasar por el osteoblasto).",
    keyPoint: "PTH sube Ca²⁺ (vía osteoblasto-RANKL); calcitonina lo baja (inhibe directo al osteoclasto).",
  },
  "h-q18_11": {
    mechanism:
      "La matriz calcificada es impermeable, pero la red de canalículos conecta las lagunas con los capilares del conducto de Havers: las prolongaciones de osteocitos se tocan por uniones comunicantes (nexus) y permiten difusión de nutrientes y transmisión de señales mecánicas. Es la solución del hueso a un tejido duro y avascular.",
    whyNot:
      "Cada osteocito no tiene capilar propio: comparten la red canalicular. Sí sobreviven: la red lo permite. La difusión simple a través de la hidroxiapatita no existe: la matriz mineral es impermeable.",
    keyPoint: "Canalículos + nexus = la red que nutre a los osteocitos del hueso compacto.",
  },
  "h-q18_12": {
    trap: "La PTH no disuelve hueso directamente: es una hormona que manda al osteoblasto a producir RANKL. El osteoclasto hace el trabajo.",
    mechanism:
      "El osteoblasto (y osteocito) tiene el receptor de PTH: al activarse, aumenta RANKL (que se une a RANK en preosteoclastos) y disminuye OPG (el señuelo que lo neutraliza). El resultado es diferenciación y actividad osteoclástica con resorción ósea y liberación de calcio. Es la comunicación osteoblasto→osteoclasto clásica.",
    whyNot:
      "La PTH no disuelve directamente la hidroxiapatita (son los osteoclastos con ácido y catepsina K). No inhibe la bomba de protones del borde en cepillo del osteoclasto: la usa. Los condrocitos no son la vía de la resorción ósea.",
    keyPoint: "PTH → osteoblasto → RANKL↑/OPG↓ → osteoclasto activo → Ca²⁺ al plasma.",
  },
  "h-q18_13": {
    trap: "En osteoporosis el material óseo es normal pero escaso; en osteomalacia hay materia prima (osteoide) que no se mineraliza: no es lo mismo «poco hueso» que «hueso blando».",
    mechanism:
      "En la osteoporosis la relación mineral/matriz es normal, pero hay menos masa ósea: trabéculas escasas y cortical delgada por resorción > formación. En la osteomalacia/raquitismo (déficit de vitamina D) hay osteoide abundante que no se mineraliza: el hueso es blando y deformable. Clínica distinta: fracturas por fragilidad frente a dolor óseo, pseudo-fracturas y deformidades.",
    whyNot:
      "En osteoporosis no falta solo vitamina D: es multifactorial, y su déficit puede coexistir sin ser la definición. No afecta solo el cartílago: afecta el hueso. En osteomalacia no desaparecen todos los osteoblastos: estos producen osteoide que no mineraliza.",
    keyPoint: "Osteoporosis = menos hueso normal. Osteomalacia = osteoide sin mineralizar (vitamina D).",
  },
  "h-q19_1": {
    mechanism:
      "Las envolturas del músculo esquelético: epimisio rodea todo el músculo, perimisio rodea cada fascículo (grupo de fibras) y endomisio (con lámina basal y fibras reticulares) envuelve cada fibra individual.",
    whyNot:
      "Invertir endomisio/epimisio es el error típico. El sarcolema es la membrana de la fibra (no una envoltura de fascículo) y el perimisio no envuelve cada fibra individual. Periostio y endostio son del hueso, no del músculo.",
    keyPoint: "Epimisio (músculo) → perimisio (fascículo) → endomisio (fibra).",
  },
  "h-q19_2": {
    mechanism:
      "En la teoría del filamento deslizante, los discos Z se acercan, la banda I se estrecha y la banda H casi desaparece, mientras la banda A (longitud de la miosina) permanece constante. El sarcómero se acorta sin que los filamentos cambien de longitud.",
    whyNot:
      "La banda A no se acorta: es constante. Los filamentos no se acortan individualmente: se deslizan. La línea M no desaparece ni la banda H se ensancha: al contrario, la H se estrecha.",
    keyPoint: "Se acortan: I, H y distancia entre Z. Constante: A.",
  },
  "h-q19_3": {
    mechanism:
      "La tríada del músculo esquelético: un túbulo T (invaginación del sarcolema) flanqueado por dos cisternas terminales del retículo sarcoplásmico, ubicada en la unión entre las bandas A e I. El túbulo T conduce el potencial de acción al interior y las cisternas liberan el Ca²⁺ que dispara la contracción.",
    whyNot:
      "En el cardíaco la tríada está en la línea Z, con 1 túbulo T y 1 cisterna (díada), no en la unión A-I. Una caveola con cuerpo denso es de músculo liso. La titina no forma la tríada: es un filamento elástico.",
    keyPoint: "Tríada esquelética = 1 túbulo T + 2 cisternas del RS, en la unión A-I.",
  },
  "h-q19_4": {
    mechanism:
      "En el filamento delgado (actina F + tropomiosina + troponina), la troponina C fija Ca²⁺; la TnI inhibe la interacción actina-miosina y la TnT une el complejo a la tropomiosina. Al unirse el Ca²⁺ a TnC, el complejo se desplaza y libera los sitios de unión de la miosina.",
    whyNot:
      "TnI inhibe y TnT ancla; ninguna fija el calcio. La calmodulina es el sensor de Ca²⁺ del músculo liso (activando la miosina cinasa), no del filamento delgado esquelético.",
    keyPoint: "Ca²⁺ se une a TnC; TnI inhibe; TnT ancla a tropomiosina.",
  },
  "h-q19_5": {
    mechanism:
      "La motoneurona libera acetilcolina (ACh) en la placa motora; se une a receptores nicotínicos, despolariza la fibra y dispara la contracción. En la miastenia grave, autoanticuerpos contra esos receptores los reducen y bloquean: debilidad que empeora con el esfuerzo y mejora con anticolinesterásicos.",
    whyNot:
      "Noradrenalina es del simpático; la dopamina del sistema nervioso central; la serotonina del rafe y las plaquetas. Ninguna es el transmisor de la placa motora, y el rigor mortis no es una enfermedad autoinmune.",
    keyPoint: "Placa motora = acetilcolina; miastenia = anticuerpos anti-receptor nicotínico.",
  },
  "h-q19_6": {
    mechanism:
      "Los discos intercalares unen cardiomiocitos extremo a extremo: fasciae adherentes y desmosomas en la porción transversal dan anclaje mecánico, y las uniones de hendidura (nexos) en la lateral dan acoplamiento eléctrico que permite que el corazón se contraiga como un sincicio funcional.",
    whyNot:
      "No hay uniones oclusivas como función principal en el disco (aislan, no acoplan). Los hemidesmosomas no anclan a fibras de Sharpey ahí. Ni hay placas motoras entre cada cardiomiocito: el acoplamiento es eléctrico por nexos.",
    keyPoint: "Disco intercalar: desmosomas/fascia adherente (mecánico) + nexos (eléctrico).",
  },
  "h-q19_7": {
    mechanism:
      "El cardíaco se distingue por fibras ramificadas con 1 (o 2) núcleos centrales, discos intercalares escalonados y halo claro perinuclear (glucógeno); el esquelético tiene fibras cilíndricas sin ramificar con múltiples núcleos periféricos. Ambos son estriados.",
    whyNot:
      "El cardíaco no tiene decenas de núcleos periféricos (eso es el esquelético). Sí tiene discos intercalares. El esquelético no es ramificado ni tiene núcleos centrales únicos.",
    keyPoint: "Cardíaco: ramificado, 1–2 núcleos centrales, discos intercalares. Esquelético: cilíndrico, multinucleado periférico.",
  },
  "h-q19_8": {
    mechanism:
      "El músculo liso carece de sarcómeros alineados: sin estrías. Sus células fusiformes forman haces; en corte longitudinal el núcleo central se ve alargado («en sacacorchos» si está contraído), y en transversal los diámetros varían con o sin núcleo según dónde corte la célula.",
    whyNot:
      "Tener estrías marcadas describe al estriado (esquelético/cardíaco). Los discos intercalares son del cardíaco. Núcleo único central es del liso (y cardíaco), no del esquelético (multinucleado periférico).",
    keyPoint: "Liso: sin estrías, fusiforme, núcleo central. Estriado: con estrías.",
  },
  "h-q19_9": {
    mechanism:
      "El cardiomiocito tiene un potencial de acción con meseta por entrada de Ca²⁺ extracelular, lo que prolonga el periodo refractario casi toda la contracción: el músculo debe relajarse para llenarse antes del siguiente latido. Por eso no hay tetania cardíaca (sería mortal: no llenaría). La contracción depende del Ca²⁺ del retículo sarcoplásmico más el extracelular (acoplamiento excitación-contracción dependiente de Ca²⁺ externo).",
    whyNot:
      "El corazón sí usa calcio y ATP. Tiene actina y miosina como el esquelético. La acetilcolina del vago inhibe (baja frecuencia), no es la causa de la no tetania.",
    keyPoint: "Meseta cardíaca → periodo refractario largo → no hay tetania: el corazón se llena antes del siguiente latido.",
  },
  "h-q19_10": {
    mechanism:
      "Las tipo I (rojas) tienen mioglobina abundante, muchas mitocondrias y metabolismo oxidativo resistente a la fatiga (postura, resistencia). Las tipo IIb (blancas) tienen pocas mitocondrias, mucho glucógeno y contracción rápida glucolítica que se fatiga pronto (explosión).",
    whyNot:
      "Las tipo I sí tienen sarcómeros (todo el esquelético es estriado). No usan SOLO glucólisis anaerobia: son oxidativas. No son multinucleadas periféricas por ser tipo I: todas las fibras esqueléticas lo son.",
    keyPoint: "Tipo I = roja, oxidativa, incansable. Tipo IIb = blanca, glucolítica, fatigable.",
  },
  "h-q19_11": {
    mechanism:
      "En los discos intercalares coexisten fasciae adherentes y desmosomas en el componente transversal (acoplamiento mecánico que transmite la fuerza) y uniones comunicantes (nexos) en el lateral (acoplamiento eléctrico que permite el sincicio funcional).",
    whyNot:
      "Las uniones estrechas impermeables no son el acoplamiento del disco. No hay sinapsis químicas colinérgicas entre cada cardiomiocito: el acoplamiento es eléctrico por nexos. Las placas motoras son del esquelético.",
    keyPoint: "Disco intercalar = mecánico (desmosomas) + eléctrico (nexos).",
  },
  "h-q19_12": {
    trap: "El rigor no es tetania ni contracción activa: es ausencia de ATP para deshacer el puente. El músculo liso también se afecta.",
    mechanism:
      "Al agotarse el ATP (tras la muerte), las cabezas de miosina quedan fuertemente unidas a la actina porque se necesita ATP nuevo para separarlas; además el Ca²⁺ no se bombea de vuelta al retículo sarcoplásmico (SERCA depende de ATP). El sarcómero se queda en puentes cruzados rígidos: rigidez cadavérica que se resuelve con la autólisis.",
    whyNot:
      "No hay síntesis explosiva de proteínas tras morir. La hiperpolarización extrema no causa rigidez: es la falta de ATP. La calmodulina no sustituye a la troponina.",
    keyPoint: "Rigor mortis = sin ATP, los puentes actina-miosina no se deshacen.",
  },
  "h-q19_13": {
    trap: "Los anticolinesterásicos no curan: solo compensan temporalmente. Y no regeneran los receptores destruidos.",
    mechanism:
      "En la miastenia gravis los autoanticuerpos bloquean y destruyen receptores nicotínicos de ACh: la señal queda débil. Los anticolinesterásicos prolongan la permanencia de ACh en la hendidura sináptica al inhibir su degradación, aumentando la probabilidad de activar los receptores remanentes: mejora sintomática, no curativa.",
    whyNot:
      "No regeneran los túbulos T (eso no está lesionado). No bloquean canales de Ca²⁺ presinápticos. No convierten el músculo esquelético en liso: siguen siendo esquelético. Solo inhiben la acetilcolinesterasa.",
    keyPoint: "Miastenia: pierde receptores nicotínicos; el anticolinesterásico deja más ACh disponible.",
  },
};
