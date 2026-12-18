import type { QuestionBoost } from "../question-enhance";

export const BOOST: Record<string, QuestionBoost> = {
  "uri-q1": {
    simple:
      "Los riñones viven pegados atrás, desde la última costilla (T12) hasta la tercera lumbar (L3).",
    why: "Esa altura explica por qué un golpe en la espalda baja puede amenazarlos y por qué se palpan bajo el reborde costal.",
    trap: "El derecho está un poco más bajo por el hígado; ninguno está en el tórax ni en la pelvis.",
    mechanism:
      "Los riñones son retroperitoneales y se extienden de T12 a L3, envueltos en grasa perirrenal dentro de la fascia de Gerota; el polo superior alcanza la 11ª–12ª costilla. El derecho queda alrededor de 1–2 cm más bajo porque el hígado lo desplaza hacia abajo.",
    whyNot:
      "T4–T8 es tórax (corazón y pulmones) y C7–T1 es cuello y hombro: el riñón es abdominal posterior. L5–S1 es pelvis menor, demasiado abajo: ahí están la vejiga y el útero, no los riñones.",
    keyPoint:
      "Riñones en T12–L3, retroperitoneales; el derecho baja por el hígado.",
  },
  "uri-q2": {
    simple:
      "Filtrar en el glomérulo cruza tres coladores: el capilar con poros, la malla cargada y los pies de los podocitos.",
    why: "Cada capa filtra por tamaño y por carga: juntas dejan pasar agua y sales, pero retienen células y albúmina.",
    trap: "La mesangial sostiene y limpia, pero no forma la barrera; la mácula densa es sensora tubular, no está en el filtro.",
    mechanism:
      "La barrera combina tres capas en serie: (1) el endotelio capilar fenestrado, con fenestras de 70–100 nm sin diafragma que dejan pasar el plasma sin células; (2) la membrana basal glomerular trilaminar (colágena IV, laminina, nidógeno y proteoglucanos aniónicos de heparán sulfato que repelen la albúmina por carga); y (3) las hendiduras entre pedicelos podocitarios cubiertas por el diafragma de filtración (nefrina), que filtra por tamaño.",
    whyNot:
      "El epitelio cúbico simple no forma capilares glomerulares. El endotelio continuo con pericitos es el de los vasos sistémicos comunes, no el del penacho. Las células mesangiales dan sostén y la mácula densa censa NaCl, pero ninguna de las dos es el filtro.",
    keyPoint:
      "Barrera = fenestrado + MBG aniónica + diafragma podocitario (nefrina).",
  },
  "uri-q3": {
    simple:
      "Filtras unos 180 litros al día… y orinas solo litro y medio: el riñón recupera el 99%.",
    why: "Ese volumen filtrado enorme permite depurar desechos sin deshidratarte: filtrar mucho y recuperar casi todo.",
    trap: "La TFG se multiplica por los minutos del día (1440), no por las horas: 125 × 1440 ≈ 180 000 mL.",
    mechanism:
      "La TFG normal es de unos 125 mL/min entre ambos riñones. En 24 horas: 125 mL/min × 1440 min = 180 000 mL, es decir, unos 180 L/día de ultrafiltrado. El túbulo reabsorbe en torno al 99% y quedan aproximadamente 1.5 L de orina diaria. Por eso un fallo de la reabsorción (diabetes insípida, diuréticos de asa) pierde litros con rapidez.",
    whyNot:
      "18 L sería la décima parte: el error clásico de multiplicar por horas en vez de minutos. 60 L no corresponde a ninguna multiplicación correcta. Y 500 L excede casi tres veces el filtrado real de un día.",
    keyPoint: "125 mL/min × 1440 ≈ 180 L/día filtrados; se reabsorbe el 99%.",
  },
  "uri-q4": {
    simple:
      "La uretra femenina es un túnel cortito de unos 4 cm: por eso las infecciones suben fácil a la vejiga.",
    why: "La cercanía del meato con la vagina y el ano explica la frecuencia de la cistitis en la mujer.",
    trap: "La masculina es larga (unos 20 cm), atraviesa la próstata y tiene tres porciones; la femenina no.",
    mechanism:
      "La uretra femenina mide alrededor de 3.5–4 cm desde la vejiga hasta el vestíbulo vaginal, por delante de la vagina. Sin próstata ni porciones tubulares largas, las bacterias perineales (sobre todo E. coli) recorren un camino corto hasta la vejiga: de ahí la mayor frecuencia de infección urinaria baja en mujeres.",
    whyNot:
      "Larga atravesando la próstata describe a la uretra masculina. No desemboca en el periné posterior: abre en el vestíbulo, por delante de la vagina. Y no tiene tres porciones: es un conducto único y corto.",
    keyPoint:
      "Femenina: unos 4 cm hasta el vestíbulo → cistitis ascendente frecuente.",
  },
  "uri-q5": {
    simple:
      "La vejiga se estira sin romperse ni dejar escapar orina gracias a su epitelio de transición (urotelio).",
    why: "Necesita expandirse al llenarse y sellar contra una orina concentrada y tóxica: el urotelio hace ambas cosas.",
    trap: "El queratinizado es piel y el ciliado es respiratorio: la vejiga no tiene ninguno de los dos.",
    mechanism:
      "El urotelio tiene células superficiales en sombrilla con placas de uroplaquinas y uniones estrechas muy herméticas. En reposo está plegado en varias capas y al distenderse se aplana a 2–3 capas desplegando su reserva superficial, sin perder impermeabilidad frente a la orina hipertónica y la urea (cálices, uréteres, vejiga y uretra proximal).",
    whyNot:
      "El escamoso estratificado queratinizado es epidermis antirroce, no elástico así. El cúbico simple no tolera grandes distensiones. El cilíndrico ciliado barre moco en la vía respiratoria: no guarda orina.",
    keyPoint:
      "Vejiga = urotelio: se estira con placas de uroplaquina y no deja filtrar orina.",
  },
  "uri-q6": {
    simple:
      "La ADH abre «llaves de agua» (acuaporinas) al final del túbulo para no perder líquido.",
    why: "Sin ADH orinas litros de agua clara (diabetes insípida); con ADH concentras la orina al máximo.",
    trap: "La rama descendente ya es permeable al agua siempre (AQP1 constitutiva): no necesita ADH.",
    mechanism:
      "La ADH (vasopresina, de origen hipotálamo-neurohipofisario) se une a receptores V2 en las células principales e inserta acuaporinas AQP-2 en la membrana apical del túbulo distal final y del conducto colector (con AQP-3/4 basolaterales siempre presentes), permitiendo que el agua siga el gradiente osmótico medular y se reabsorba. Sin ADH, el colector es impermeable al agua y sale orina diluida abundante. En el túbulo proximal y la rama descendente, la permeabilidad por AQP-1 es constitutiva y no depende de hormona.",
    whyNot:
      "El túbulo contorneado proximal reabsorbe isotónicamente con AQP-1 siempre abierta, sin regulación por ADH. La rama descendente del asa de Henle también tiene AQP-1 constitutiva en su segmento delgado. Y la cápsula de Bowman filtra el plasma: no reabsorbe agua de forma regulable.",
    keyPoint:
      "ADH → AQP-2 en el colector: con ADH concentras la orina; sin ADH la diluyes.",
  },
  "uri-q7": {
    mechanism:
      "La inulina (un polímero de fructosa) cumple los requisitos del marcador ideal de filtración glomerular: se filtra libremente en el glomérulo, no se une a proteínas plasmáticas, no se reabsorbe ni se secreta a lo largo de la nefrona y no se metaboliza. Por tanto, todo lo que aparece en la orina proviene del filtrado y su aclaramiento (U × V / P) equivale a la TFG. La creatinina endógena se acerca, pero se secreta alrededor del 10% en el túbulo proximal (su aclaramiento sobreestima ligeramente la TFG) y el PAH se secreta casi por completo (sirve para medir flujo plasmático renal, no TFG).",
    whyNot:
      "Filtrarse y además secretarse activamente describe al PAH, no a la inulina. Reabsorberse por completo en el túbulo anularía su utilidad como marcador. Y no la produce el túbulo proximal: es un polisacárido exógeno que solo se filtra y se excreta intacto.",
    keyPoint:
      "Inulina = se filtra y sale intacta: su aclaramiento ES la tasa de filtración glomerular.",
  },
  "uri-q8": {
    mechanism:
      "En la rama gruesa ascendente del asa de Henle, el cotransportador NKCC2 (Na+-K+-2Cl-) saca sal sin agua (es el segmento diluyente) y construye el gradiente osmótico medular mediante el multiplicador de contracorriente. La furosemida y los demás diuréticos de asa bloquean el NKCC2: se abole el gradiente medular, la orina no puede concentrarse y se produce una diuresis intensa con pérdida de Na+, K+, Ca2+ y Mg2+ (hipocalemia, hipocalcemia e hipomagnesemia).",
    whyNot:
      "El túbulo contorneado proximal reabsorbe por la bomba Na+/K+-ATPasa y cotransportes, sin NKCC2. La rama descendente delgada es permeable al agua por AQP1 y no tiene este cotransportador. El conducto colector responde a aldosterona y ADH (canales ENaC y acuaporinas), no a la furosemida. Las tiazidas actúan en el distal (Na-Cl) y la espironolactona en el colector.",
    keyPoint:
      "Furosemida = bloquea NKCC2 en la rama gruesa ascendente: el diurético más potente.",
  },
  "uri-q9": {
    mechanism:
      "Tres señales estimulan la secreción de renina por las células yuxtaglomerulares de la arteriola aferente: (1) la caída de la presión de perfusión renal, detectada por el barorreceptor de la aferente; (2) la caída del NaCl tubular detectada por la mácula densa (vía menos adenosina y más prostaglandinas); y (3) el aumento del tono simpático beta-1. Un aumento de la presión de perfusión estira la pared de la aferente y frena directamente la liberación de renina: es la retroalimentación negativa del eje renina-angiotensina-aldosterona.",
    whyNot:
      "La disminución del NaCl en la mácula densa estimula la renina, no la frena. El aumento del simpático beta-1 también la estimula. La hipovolemia baja la presión de perfusión y por eso la estimula. Solo el aumento de la presión de perfusión renal la disminuye directamente.",
    keyPoint:
      "Renina: la encienden presión baja, NaCl bajo y simpático beta-1; la apaga la presión alta.",
  },
  "uri-q10": {
    mechanism:
      "La aldosterona se une a su receptor mineralocorticoide en las células principales del conducto colector e induce la expresión e inserción de canales ENaC (reabsorción de Na+), de la bomba Na+/K+-ATPasa basolateral y de canales ROMK (secreción de K+ a cambio): retiene sodio y agua y elimina potasio. Las intercaladas tipo alfa secretan H+ y las tipo beta secretan bicarbonato (manejan el pH). La espironolactona bloquea el receptor de aldosterona en las principales: ahorra potasio y puede causar hipercalemia. La misma célula principal inserta acuaporina 2 ante la ADH (agua, sin mover Na+/K+).",
    whyNot:
      "Las células intercaladas tipo alfa secretan H+ y las tipo beta secretan bicarbonato: manejan el equilibrio ácido-base, no el intercambio principal de Na+/K+. Los podocitos están en el glomérulo (cápsula de Bowman) y las mesangiales dan soporte intraglomerular: ninguna está en el conducto colector reabsorbiendo sodio.",
    keyPoint:
      "Principal = Na+ hacia adentro, K+ hacia afuera (aldosterona). Intercalada = pH.",
  },
  "uri-q11": {
    mechanism:
      "En el hilio renal (la cara medial cóncava), de anterior a posterior se ordenan: vena renal (la más anterior), arteria renal (plano intermedio) y pelvis renal (la más posterior): la regla «VAP». La vena renal izquierda, más larga, cruza por delante de la aorta y por detrás de la arteria mesentérica superior. Esta relación se ve en los cortes axiales y guía la disección y la cirugía renal (trasplante, nefrectomía).",
    whyNot:
      "Colocar la pelvis renal por delante invierte el orden real: es la estructura más posterior. Poner la arteria delante de la vena también lo invierte. Cualquier orden que no sea vena–arteria–pelvis contradice la anatomía del hilio y la regla VAP.",
    keyPoint: "VAP en el hilio: Vena delante, Arteria en medio, Pelvis detrás.",
  },
  "uri-q12": {
    mechanism:
      "La arteria uterina, rama de la división anterior de la ilíaca interna, cruza por delante y por encima del uréter a unos 1–2 cm del cuello uterino, dentro del ligamento cardinal («el agua pasa bajo el puente»: el uréter es el agua). Al pinzar y ligar la arteria durante una histerectomía, el uréter queda muy cerca del campo quirúrgico y es la estructura más susceptible de lesionarse (con fístula urinaria posterior), por lo que debe identificarse antes de ligar.",
    whyNot:
      "La arteria ovárica cruza el uréter más arriba, cerca del infundíbulo en el ligamento suspensorio del ovario: no es el cruce junto al cérvix. La ilíaca externa discurre lateral al uréter pélvico y no lo cruza a ese nivel. Y el nervio obturador corre por la pared lateral de la pelvis, sin relación con el uréter.",
    keyPoint:
      "«Agua bajo el puente»: la arteria uterina pasa sobre el uréter a 1–2 cm del cérvix.",
  },
  "uri-q13": {
    mechanism:
      "La hipovolemia (vómitos y diarrea) reduce la perfusión renal y la TFG, pero el túbulo está sano y conserva avidez por sodio y urea bajo el eje renina-angiotensina-aldosterona, la ADH y el simpático: por eso el sodio urinario es bajo (10 mEq/L), la FENa es menor del 1% y la urea se reabsorbe proporcionalmente más que la creatinina (BUN/creatinina de 28:1), con sedimento urinario blando. Es una lesión funcional y reversible con volumen; si la hipoperfusión persiste, el túbulo se necrosa (FENa mayor del 2% y cilindros granulosos) y se convierte en daño estructural.",
    whyNot:
      "La necrosis tubular aguda cursa con FENa mayor del 2% y cilindros granulosos, porque el túbulo ya no reabsorbe: lo contrario de este caso. El síndrome nefrótico es proteinuria mayor de 3.5 g/día con hipoalbuminemia y edema, no este patrón de avidez de sodio. Y la infección urinaria no explica la oliguria con estos índices ni la relación BUN/creatinina de 28:1.",
    keyPoint:
      "Prerrenal = riñón «sediento»: FENa <1%, BUN/creatinina >20 y Na urinario bajo. Se cura con volumen.",
  },
  "uri-q14": {
    mechanism:
      "La lesión de los podocitos o de la membrana basal glomerular permite perder proteínas a más de 3.5 g/día (sobre todo albúmina): cae la presión oncótica plasmática y aparece edema, mientras el hígado compensa fabricando lipoproteínas (hiperlipidemia). Causas frecuentes: enfermedad de cambios mínimos (niños), glomeruloesclerosis focal y segmentaria, nefropatía membranosa y nefropatía diabética (adultos). El edema es blando y gravitacional y la orina se ve espumosa por la proteinuria.",
    whyNot:
      "Hematuria con hipertensión, oliguria y cilindros hemáticos describe el síndrome NEFRÍTICO (inflamación glomerular), no el nefrótico. Piuria, bacteriuria y disuria son infección urinaria. La hipercalcemia con acidosis metabólica y poliuria orienta a un problema tubular o metabólico, no a una fuga proteica glomerular masiva.",
    keyPoint:
      "Nefrótico = proteinuria >3.5 g/día + hipoalbuminemia + edema + hiperlipidemia.",
  },
  "uri-q15": {
    mechanism:
      "Los cálculos de ácido úrico cristalizan en orina ácida y concentrada (pH bajo) y, al no contener calcio, no absorben rayos X en la radiografía simple: son radiolúcidos y se detectan como defecto de relleno en estudios con contraste o en la tomografía sin contraste. Se asocian a gota, dieta rica en purinas y síndrome metabólico. A diferencia de los cálcicos, pueden disolverse alcalinizando la orina (citrato, pH mayor de 6.5), porque la solubilidad del ácido úrico aumenta con el pH.",
    whyNot:
      "El oxalato de calcio (el cálculo más frecuente), el fosfato de calcio y la estruvita (de infecciones por bacterias ureasa-positivas como Proteus) contienen calcio o fosfato y son radiopacos. La cistina es débilmente radiopaca. Solo el ácido úrico puro es el clásico cálculo radiolúcido de la radiografía simple.",
    keyPoint:
      "Cálculo invisible en la Rx simple con cólico nefrítico = ácido úrico (orina ácida; se disuelve alcalinizando).",
  },
  "uri-q16": {
    mechanism:
      "Las células intercaladas tipo A (alfa) del conducto colector tienen una bomba de protones H+-ATPasa en su membrana apical y un intercambiador Cl-/HCO3- basolateral: secretan H+ a la luz (acompañado de amonio y fosfato como tampones) y devuelven bicarbonato nuevo a la sangre, acidificando así la orina y compensando la acidosis metabólica. Las intercaladas tipo B hacen exactamente lo contrario (secretan bicarbonato y alcalinizan). Su disfunción causa la acidosis tubular renal distal: el paciente no logra bajar el pH urinario por debajo de 5.5 pese a su acidosis sistémica.",
    whyNot:
      "Reabsorber sodio y secretar potasio es función de las células PRINCIPALES (bajo aldosterona), no de las intercaladas. Secretar bicarbonato y reabsorber H+ es lo propio de las tipo B, lo opuesto a la pregunta. Y la renina la producen las células yuxtaglomerulares de la arteriola aferente, no el epitelio del colector.",
    keyPoint:
      "Intercalada A = acidifica: saca H+ y recupera bicarbonato. La B hace lo contrario.",
  },
  "h-q11_1": {
    mechanism:
      "La cápsula renal verdadera tiene dos capas: externa de fibroblastos con colágena e interna de miofibroblastos contráctiles, que acomoda los cambios de volumen del riñón (por fuera queda la grasa perirrenal, que no es parte de la cápsula). Bajo ella, la corteza contiene los corpúsculos renales (glomérulo más cápsula de Bowman), los túbulos contorneados y los rayos medulares; la médula contiene las pirámides renales (8–18 por riñón) con las asas de Henle y los conductos colectores rectos que convergen hacia la papila.",
    whyNot:
      "El cartílago hialino no forma la cápsula renal. Los corpúsculos renales están SOLO en la corteza: la médula jamás contiene glomérulos. La médula sí tiene túbulos (asas de Henle y colectores rectos). Y la cápsula no es únicamente adiposa: la grasa es perirrenal y externa a la cápsula fibrosa.",
    keyPoint:
      "Cápsula doble (fibroblastos + miofibroblastos); corpúsculos en corteza, pirámides en médula.",
  },
  "h-q11_2": {
    mechanism:
      "El corpúsculo renal es la unidad de filtración: capilares glomerulares rodeados por la cápsula de Bowman, cuya hoja parietal externa es un epitelio plano simple que delimita el espacio urinario, y cuya hoja visceral interna está formada por podocitos, cuyas prolongaciones (pedicelos) cubren la membrana basal glomerular y forman las hendiduras de filtración con su diafragma de nefrina. Entre ambas hojas queda el espacio de Bowman, que recoge el ultrafiltrado y lo entrega al túbulo proximal.",
    whyNot:
      "La hoja parietal no es epitelio cúbico con microvellosidades, ni urotelio, ni cilíndrico ciliado: es plano simple. Y la hoja visceral no son células mesangiales (están dentro del penacho capilar, entre asas), ni fibroblastos, ni eritrocitos: son los podocitos viscerales.",
    keyPoint:
      "Hoja parietal = plano simple por fuera. Hoja visceral = podocitos pegados al capilar.",
  },
  "h-q11_3": {
    mechanism:
      "La barrera de filtración glomerular funciona como tres filtros en serie: (1) el endotelio capilar fenestrado, con fenestras de 70–100 nm sin diafragma que dejan pasar el plasma libre de células; (2) la membrana basal glomerular (MBG), trilaminar, con colágena IV, laminina, nidógeno y proteoglicanos aniónicos de heparán sulfato que repelen por carga a la albúmina; y (3) los pedicelos de los podocitos interdigitados, unidos por el diafragma de hendidura de nefrina, que filtra por tamaño.",
    whyNot:
      "El endotelio continuo con uniones estrechas no existe en el glomérulo (es fenestrado) y allí no hay lámina elástica ni astrocitos. El epitelio cúbico con músculo liso y adventicia describe un conducto, no un filtro. Las células claras, oscuras e intersticiales son variantes del conducto colector, ajenas a la barrera.",
    keyPoint:
      "Filtro triple: fenestrado + MBG con carga negativa + pedicelos con diafragma de nefrina.",
  },
  "h-q11_4": {
    mechanism:
      "El túbulo contorneado proximal (TCP) es el segmento que más reabsorbe: recupera en torno al 65% del ultrafiltrado (unos 120 de los 180 L/día) de forma isotónica, impulsado por la bomba Na+/K+-ATPasa basolateral y la acuaporina-1 (AQP1) apical constitutiva. Por cotransporte con sodio rescata casi el 100% de la glucosa filtrada (transportadores SGLT, saturables en diabetes, de ahí la glucosuria) y alrededor del 98% de los aminoácidos, además de bicarbonato, fosfato y pequeñas proteínas por endocitosis mediada por su borde en cepillo.",
    whyNot:
      "El 10%/50%, el 95%/20% y el 5%/0% no corresponden a la fisiología tubular: el TCP es justamente el segmento que más reabsorbe (dos tercios del filtrado y la glucosa completa). El túbulo distal y el colector solo hacen ajustes finos de Na+, K+, Ca2+ y agua, y en condiciones normales no rescatan glucosa porque ya no queda ninguna.",
    keyPoint:
      "TCP = el obrero pesado: 65% del agua filtrada y casi el 100% de la glucosa.",
  },
  "h-q11_5": {
    mechanism:
      "La rama delgada descendente del asa de Henle es muy permeable al agua por acuaporina-1 (AQP1) y menos permeable a Na+ y urea: al bajar, el agua sale al intersticio medular y el túbulo se concentra. La rama ascendente delgada (y con mayor fuerza la gruesa) es impermeable al agua y muy permeable a Na+ y Cl- (en la gruesa vía el cotransportador NKCC2): saca sal sin agua y diluye el túbulo. Esa asimetría a contracorriente crea y mantiene el gradiente osmótico medular (mecanismo multiplicador de contracorriente), base para concentrar la orina.",
    whyNot:
      "Afirmar que la descendente es impermeable al agua invierte la fisiología: es justamente la permeable. La ascendente no es la permeable al agua, sino todo lo contrario (es el segmento diluyente). Ninguna rama es totalmente impermeable a agua e iones a la vez. Y el asa de Henle no secreta eritropoyetina: eso ocurre en el intersticio cortical.",
    keyPoint:
      "Al bajar sale el agua (AQP1); al subir sale la sal sin agua. Así nace la salmuera medular.",
  },
  "h-q11_6": {
    mechanism:
      "El aparato yuxtaglomerular, situado en el polo vascular del corpúsculo, integra tres componentes: la mácula densa (células del túbulo distal que censan el NaCl que llega vía el cotransportador NKCC2), las células yuxtaglomerulares de la arteriola aferente (que secretan renina según la presión de perfusión y el tono simpático beta-1) y las células mesangiales extraglomerulares (que transmiten señales entre ambas). En el conducto colector, la ADH (vasopresina) regula las acuaporinas AQP-2 de las células principales insertándolas en la membrana apical para reabsorber agua.",
    whyNot:
      "Los podocitos, el túbulo proximal y el cáliz menor no forman el aparato yuxtaglomerular. Las AQP-2 no las regulan la insulina, la secretina ni la calcitonina: las regula la ADH. Y las AQP-1 del túbulo proximal son constitutivas (siempre abiertas), a diferencia de las AQP-2 regulables del colector.",
    keyPoint:
      "Aparato yuxtaglomerular = mácula densa + yuxtaglomerulares + mesangiales. AQP-2 manda la ADH.",
  },
  "h-q11_7": {
    mechanism:
      "Las células intersticiales corticales con aspecto de fibroblastos (peritubulares) expresan el factor inducible por hipoxia (HIF) ante la caída de oxígeno tisular renal y sintetizan eritropoyetina (EPO), que estimula la eritropoyesis en la médula ósea. El riñón recibe una fracción enorme del gasto cardiaco y censa con precisión la hipoxia; por eso la insuficiencia renal crónica cursa con anemia normocítica al caer la masa productora de EPO. En el adulto la fuente principal de EPO es el riñón (el hígado fetal la producía en la vida embrionaria).",
    whyNot:
      "La mácula densa es sensora de NaCl tubular, no productora de EPO. Las células oscuras intercalares manejan el equilibrio ácido-base del colector. Los podocitos forman el filtro glomerular. Ninguna de esas tres sintetiza eritropoyetina como fuente principal en el adulto.",
    keyPoint:
      "La EPO renal la fabrican las intersticiales corticales tipo fibroblasto (vía HIF ante hipoxia).",
  },
  "h-q11_8": {
    mechanism:
      "El epitelio de transición (urotelio) tapiza los cálices renales, la pelvis renal, los uréteres, la vejiga y el segmento inicial (proximal) de la uretra. Sus células superficiales en sombrilla, a veces binucleadas, tienen placas apicales de uroplaquinas y muchos pliegues fusiformes que se despliegan cuando el órgano se distiende, duplicando la superficie sin romperse y manteniendo una barrera impermeable frente a la orina hipertónica y tóxica. En reposo, el urotelio del uréter se pliega y esterella la luz.",
    whyNot:
      "El epitelio plano simple recubre alvéolos y endotelios para intercambiar, no para guardar orina. El cilíndrico ciliado es respiratorio (barre moco). El plano estratificado queratinizado es epidérmico y solo aparece en la porción distal de la uretra. El urotelio cambia de grosor aparente según el llenado: es la clave de su nombre «de transición».",
    keyPoint:
      "Vía urinaria = urotelio: un acordeón impermeable de los cálices a la uretra proximal.",
  },
  "h-q11_9": {
    mechanism:
      "En el corpúsculo renal se ve el penacho capilar glomerular como un ovillo celular en el centro, rodeado por el espacio urinario (o espacio de Bowman): un halo claro en forma de media luna o «C» que recoge el ultrafiltrado, delimitado por fuera por la hoja parietal de la cápsula de Bowman, de epitelio plano simple con núcleos aplanados. Todo corpúsculo renal vive solo en la corteza: ver corpúsculos identifica la corteza de un vistazo (en la médula solo hay túbulos rectos y asas de Henle).",
    whyNot:
      "No es el conducto de Hering (es un conducto biliar hepático, tapizado por colangiocitos). No es un centro germinativo linfoide (de linfocitos B). Y no es la luz alveolar (de neumocitos tipo I del pulmón): las tres son estructuras de otros órganos. Lo que rodea al glomérulo en la corteza es el espacio de Bowman.",
    keyPoint:
      "El halo blanco en «C» alrededor del ovillo es el espacio de Bowman: y estás en la corteza.",
  },
  "h-q11_10": {
    mechanism:
      "El túbulo contorneado proximal (TCP) se reconoce por células altas y muy eosinófilas (ricas en mitocondrias), con un borde en cepillo apical prominente que hace la luz estrecha, sucia e irregular, y con menos núcleos visibles por corte transversal (porque las células son grandes). El túbulo contorneado distal (TCD) es más pálido, sin borde en cepillo, con luz amplia y «limpia» y más núcleos por corte. Esa morfología refleja su función: el TCP reabsorbe en masa (~65% del filtrado y ~100% de la glucosa) y el TCD solo ajusta finamente Na+, Ca2+ y pH bajo aldosterona.",
    whyNot:
      "Invertirlos (TCP claro con luz limpia y TCD rosado con borde en cepillo) contradice la micrografía y la fisiología. No tienen la misma cantidad de microvellosidades: el borde en cepillo proximal es su sello distintivo. Y el TCD no contiene el glomérulo en su interior: el corpúsculo renal es una estructura independiente junto a la que pasan ambos túbulos.",
    keyPoint:
      "TCP = rosado fuerte, borde en cepillo, luz sucia y estrecha. TCD = pálido, luz limpia y amplia.",
  },
  "h-q11_11": {
    mechanism:
      "El uréter en corte transversal muestra una luz estrellada característica (el urotelio plegado en reposo) tapizada por epitelio de transición, con una muscular propia de orden invertido respecto al intestino: capa longitudinal interna y circular externa (2–3 capas, con predominio longitudinal en el tercio distal, lo que favorece el peristaltismo). La vejiga, en cambio, tiene un urotelio más grueso sobre el músculo detrusor: tres capas entrelazadas en planos distintos que al contraerse en conjunto exprimen la vejiga para vaciarla.",
    whyNot:
      "El uréter no tiene luz circular lisa con cartílago hialino en C (eso describiría a la tráquea). La vejiga no está tapizada por epitelio plano estratificado queratinizado ni carece de músculo: tiene urotelio sobre un detrusor potente. Y el uréter no tiene vellosidades intestinales ni células de Paneth: eso es del intestino delgado.",
    keyPoint:
      "Uréter: luz en estrella y muscular invertida. Vejiga: detrusor en tres planos entrelazados.",
  },
  "h-q11_12": {
    mechanism:
      "Los pedicelos de los podocitos se interdigitan sobre la membrana basal glomerular dejando hendiduras de filtración cubiertas por el diafragma de filtración, una lámina de proteínas como la nefrina (y la podocina) que bloquea el paso de proteínas de tamaño de la albúmina en adelante. Dentro del penacho, las células mesangiales intraglomerulares sostienen las asas capilares, regulan el área de filtración (se contraen) y fagocitan complejos inmunes y detritos atrapados en la membrana basal, manteniendo el filtro permeable.",
    whyNot:
      "La mácula densa es la sensora tubular del polo vascular y los fibroblastos peritubulares están fuera del glomérulo: ninguno forma el diafragma. Las intercaladas del colector manejan pH y los pericitos rodean capilares sistémicos. El epitelio de transición tapiza la vejiga. Y las yuxtaglomerulares secretan renina en la arteriola aferente, no fagocitan dentro del penacho.",
    keyPoint:
      "Nefrina entre pedicelos = diafragma que retiene albúmina. Mesangial = soporte y limpieza.",
  },
  "h-q11_13": {
    mechanism:
      "La barrera de filtración retiene albúmina por dos mecanismos a la vez: tamaño (diafragma de nefrina entre pedicelos) y carga (los proteoglicanos de heparán sulfato de la membrana basal glomerular son polianiones que repelen electrostáticamente a la albúmina, también aniónica, y casi del tamaño del poro). Al borrarse los pedicelos y perderse esa carga negativa, la albúmina escapa en masa a la orina: proteinuria masiva, hipoalbuminemia y caída de la presión oncótica plasmática, con edema generalizado (síndrome nefrótico).",
    whyNot:
      "La secreción de renina no depende del epitelio vesical. La presión oncótica capilar baja (no sube) al perder albúmina: por eso el líquido sale al intersticio en vez de reabsorberse. Y la filtración de glucosa no cesa: el túbulo proximal la sigue reabsorbiendo; el defecto es la fuga de proteínas en el glomérulo, no un fallo de reabsorción tubular.",
    keyPoint:
      "Sin carga negativa ni pedicelos, la albúmina se fuga: proteinuria nefrótica y edema.",
  },
  "h-q11_14": {
    trap: "Nefrótico (proteína masiva sin hematuria franca) no es nefrítico (hematuria, hipertensión y cilindros hemáticos): no los mezcles en el examen.",
    mechanism:
      "En la enfermedad de cambios mínimos el glomérulo se ve normal al microscopio óptico, pero al microscopio electrónico los pedicelos podocitarios están borrados (foot process effacement) y la membrana basal glomerular pierde sus polianiones de heparán sulfato. Al fallar ambos filtros (tamaño y carga), la albúmina pasa a la orina en cantidad masiva: baja la presión coloidosmótica plasmática, el líquido sale al intersticio (edema) y el hígado compensa con hiperlipidemia. Es la causa clásica de síndrome nefrótico en niños y suele responder a esteroides.",
    whyNot:
      "Las células principales del colector no se necrosan por exceso de ADH en este cuadro: el defecto es glomerular, no tubular. Las arteriolas eferentes no se obstruyen elevando la presión coloidosmótica a 80 mmHg (fisiológicamente imposible). Y el urotelio vesical está intacto: la fuga de proteínas ocurre en el glomérulo, aguas arriba de toda la vía urinaria.",
    keyPoint:
      "Cambios mínimos = pedicelos borrados + carga negativa perdida → albúmina fuera, edema.",
  },
  "h-q11_15": {
    trap: "Si la mácula densa detecta MUCHO NaCl hace lo contrario: contrae la aferente (feedback tubuloglomerular) y frena la renina. La respuesta depende de si la sal sube o baja.",
    mechanism:
      "La mácula densa censa el NaCl que llega al túbulo distal mediante su cotransportador NKCC2. Si el NaCl cae (hipoperfusión renal, menor filtrado): (1) disminuye la señal de adenosina que contraía la arteriola aferente vía receptores A1, con lo que la aferente se dilata y sube la filtración (retroalimentación tubuloglomerular); y (2) aumentan prostaglandinas y óxido nítrico que estimulan a las células yuxtaglomerulares a liberar renina, activando el eje renina-angiotensina-aldosterona (vasoconstricción eferente que sostiene la presión glomerular, más retención de Na+ por aldosterona). Todo para recuperar filtración y volumen.",
    whyNot:
      "Contraer intensamente la aferente y bloquear la aldosterona sería la respuesta a una carga ALTA de NaCl, justo lo contrario: con poco NaCl hay que dilatar y activar el RAAS. Las acuaporinas-2 no se destruyen: se insertan con ADH cuando falta agua. Y la reabsorción proximal de glucosa no se inhibe por este mecanismo sensor: el TCP sigue rescatándola.",
    keyPoint:
      "Mácula densa con NaCl bajo: dilata la aferente y libera renina. Con NaCl alto: al revés.",
  },
};
