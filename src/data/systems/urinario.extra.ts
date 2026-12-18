import type { SystemExtra } from "./merge";

export const urinarioExtra: SystemExtra = {
  guide: {
    title: "Guía de estudio: sistema urinario",
    what: "Los riñones filtran el plasma, ajustan el volumen y la composición de los líquidos corporales, eliminan desechos y participan en el control de la presión arterial, el equilibrio ácido-base, la producción de eritrocitos y la activación de la vitamina D. Los uréteres, la vejiga y la uretra almacenan y eliminan la orina.",
    why: "El riñón es el órgano que mantiene constante el medio interno: entiende la nefrona y entenderás la hipertensión, la insuficiencia cardíaca, la deshidratación, la acidosis y casi cualquier fármaco que se elimine por orina.",
    how: "La sangre llega al glomérulo por la arteriola aferente y se filtra a través de la barrera glomerular (endotelio fenestrado, membrana basal y podocitos): salen unos 125 mL/min de filtrado, casi todo reabsorbido después. El túbulo proximal recupera cerca del 65 % de sodio y agua, glucosa y aminoácidos; el asa de Henle multiplica por contracorriente el gradiente medular; el túbulo distal y el conducto colector ajustan el sodio (aldosterona) y el agua (ADH). El aparato yuxtaglomerular vigila el NaCl del túbulo distal y la perfusión renal y libera renina.",
    traps:
      "Confundir las tres capas de la barrera de filtración o poner a las células mesangiales como parte de ella; creer que la ADH actúa en el túbulo proximal (actúa en el conducto colector); olvidar que la aldosterona reabsorbe sodio y secreta potasio; y asignar la furosemida al túbulo distal (actúa en la rama gruesa ascendente del asa).",
    keyRule:
      "TFG ≈ 125 mL/min → 180 L/día de filtrado → ~99 % reabsorbido → 1.5 L de orina. Si un fármaco cambia la TFG, altera todos los solutos que dependen de ella.",
    clinical:
      "La creatinina sérica y el cálculo de la TFG estimada (CKD-EPI) son la forma habitual de valorar la función renal. El sedimento urinario con cilindros hemáticos orienta a glomerulonefritis; con leucocitos y bacterias, a infección urinaria.",
  },
  physiology:
    "Filtración glomerular y depuración (Guyton, cap. 26–28). El filtrado depende de la presión hidrostática del capilar glomerular menos la presión oncótica del plasma y la presión en la cápsula de Bowman. La TFG se mantiene casi constante gracias a dos mecanismos de autorregulación: el reflejo miogénico de la arteriola aferente y la retroalimentación tubuloglomerular de la mácula densa, que detecta el NaCl que llega al túbulo distal y ajusta la resistencia arteriolar. La depuración plasmática o aclaramiento se calcula como C = U × V / P: la de la inulina (o creatinina) equivale a la TFG porque se filtra libremente y no se reabsorbe ni se secreta; la del PAH aproxima el flujo plasmático renal porque además se secreta. La fracción de filtración es TFG / flujo plasmático renal ≈ 20 %.\n\nManejo tubular del sodio, el agua y el equilibrio ácido-base (Guyton, cap. 27–31). El túbulo proximal reabsorbe alrededor del 65 % del sodio y del agua, y casi toda la glucosa y los aminoácidos (con cotransportadores Na⁺-glucosa SGLT2, blanco de los glifozinas); el agua sigue por ósmosis y el filtrado permanece isoosmótico. El asa de Henle establece el gradiente medular por contracorriente: la rama descendente pierde agua (permeable al agua) y la rama gruesa ascendente reabsorbe Na-K-2Cl y es impermeable al agua, dejando el intersticio hipertónico que el conducto colector aprovecha. El túbulo distal reabsorbe Na y Cl (cotransportador sensible a tiazidas) y el conducto colector ajusta el sodio mediante los canales epiteliales sensibles a la aldosterona y el agua mediante la acuaporina 2 dependiente de ADH. El riñón elimina ácidos fijos excretando H⁺ (bomba H⁺-ATPasa en las células intercaladas tipo A), reabsorbiendo bicarbonato y generando amonio; en la acidosis compensa con orina ácida y aumento de amonio (sin cambiar el pH urinario más allá de 4.5).\n\nVolumen extracelular y presión arterial (Guyton, cap. 19 y 30). El riñón regula la presión a largo plazo por natriuresis de presión: cuando la presión sube, excreta más sodio y agua y el volumen extracelular disminuye. El sistema renina-angiotensina-aldosterona se activa cuando baja la perfusión renal (células yuxtaglomerulares de la arteriola aferente), cuando disminuye el NaCl en la mácula densa o cuando aumenta el tono simpático β1: la renina convierte angiotensinógeno hepático en angiotensina I, que la ECA pulmonar transforma en angiotensina II, que produce vasoconstricción, estimula aldosterona, ADH y sed. La ADH (vasopresina) se libera por osmorreceptores hipotalámicos ante una osmolaridad > 280–285 mOsm/kg y responde también a la hipovolemia; su falta causa diabetes insípida central y su exceso, SIADH.",
  mnemonics: [
    {
      title: "Sitio de acción de los diuréticos",
      code: "Proximal · Asa · Distal · Colector",
      detail:
        "Proximal: acetazolamida (anhidrasa carbónica) y glifozinas (SGLT2). Asa de Henle (rama gruesa ascendente): furosemida (Na-K-2Cl). Distal: tiazidas (Na-Cl). Colector: espironolactona (aldosterona), amilorida (canal de Na), litio.",
    },
    {
      title: "Hilio renal de adelante hacia atrás",
      code: "V-A-P (Vena, Arteria, Pelvis)",
      detail:
        "La vena renal es anterior, la arteria renal intermedia y la pelvis renal posterior. «VAP» por delante de la columna.",
    },
    {
      title: "Hormonas con acción renal",
      code: "EPO · Renina · Calcitriol",
      detail:
        "Eritropoyetina (células intersticiales peritubulares), renina (células yuxtaglomerulares) y calcitriol (1-alfa-hidroxilasa en el túbulo proximal).",
    },
    {
      title: "Lesión renal aguda: prerrenal vs renal",
      code: "FENa < 1 % → prerrenal; FENa > 2 % → necrosis tubular aguda",
      detail:
        "En la prerrenal el riñón reabsorbe sodio con avidez (FENa < 1 %, BUN/creatinina > 20); en la necrosis tubular aguda pierde la capacidad de reabsorber sodio (FENa > 2 %).",
    },
  ],
  anatomia: [
    {
      term: "Hilio renal e irrigación",
      essential:
        "El hilio renal se dispone de adelante hacia atrás como vena renal, arteria renal y pelvis renal. La arteria renal se divide en ramas segmentarias (apical, anteriores superior e inferior, inferior y posterior) que irrigan segmentos sin anastomosis entre sí; siguen las arterias interlobares, arqueadas, interlobulillares y aferentes.",
      detail:
        "La arteria renal derecha es más larga y la vena renal izquierda también, porque cruza la aorta. Los segmentos renales son territorios terminales: la ligadura de una rama produce un infarto en cuña. Las venas siguen a las arterias, excepto en la médula, donde los vasos rectos descienden paralelos al asa de Henle.",
      why: "La disposición del hilio importa en cirugía y en radiología: en un corte axial, la vena es la estructura más anterior del pedículo. La irrigación segmentaria explica los infartos renales y la posibilidad de nefrectomía parcial.",
      how: "La sangre entra por la arteria renal, se reparte en 5 arterias segmentarias, luego interlobares, arqueadas a la base de las pirámides, interlobulillares hacia la corteza y finalmente arteriolas aferentes que forman los glomérulos.",
      trap: "La pelvis renal es POSTERIOR, no anterior. La vena renal izquierda cruza por delante de la aorta; la derecha es corta. Los segmentos renales no tienen anastomosis colaterales significativas.",
      source: "Moore 9e, cap. 5 (p. 707)",
    },
    {
      term: "Estructuras pelvianas en relación con el uréter",
      essential:
        "El uréter desciende retroperitoneal, cruza los vasos ilíacos y en la pelvis pasa por debajo de la arteria uterina (en la mujer) o del conducto deferente (en el varón) antes de entrar a la vejiga.",
      detail:
        "En la mujer, la arteria uterina cruza por encima del uréter cerca del cuello uterino («el agua pasa bajo el puente»): es un punto de riesgo de lesión quirúrgica en la histerectomía. En el varón, el conducto deferente cruza el uréter cerca del trígono. La vejiga es subperitoneal y su cara superior se relaciona con asas y, en la mujer, con el útero.",
      why: "Localizar el uréter en cirugía pélvica evita ligarlo por error, la complicación urinaria más temida de la histerectomía y de la cirugía colorrectal.",
      how: "El uréter tiene peristaltismo propio y atraviesa la pared vesical de forma oblicua; esa inserción oblicua funciona como válvula que impide el reflujo vesicoureteral cuando la vejiga se contrae.",
      trap: "La relación «arteria uterina por encima del uréter» es la clave; no es la arteria ovárica (que cruza más arriba, en el infundíbulo). El uréter no cruza por delante de la arteria ilíaca: pasa por delante de la bifurcación ilíaca.",
      source: "Moore 9e, cap. 6 (p. 929)",
    },
  ],
  histologia: [
    {
      term: "Conducto colector: células principales e intercaladas",
      essential:
        "El conducto colector tiene células principales, que reabsorben sodio y secretan potasio bajo la aldosterona, y células intercaladas: las alfa secretan H⁺ y reabsorben bicarbonato (equilibrio ácido-base), las beta secretan bicarbonato.",
      detail:
        "Las células principales expresan acuaporina 2 en su membrana apical cuando llega la ADH; su número y actividad aumentan con la aldosterona (canales ENaC y bombas Na⁺/K⁺). Las intercaladas alfa tienen abundantes mitocondrias y bomba H⁺-ATPasa; son clave en la acidosis metabólica.",
      why: "Este epitelio es el blanco de los diuréticos ahorradores de potasio (espironolactona, amilorida) y del trastorno de acidosis tubular renal distal, donde falla la bomba de protones.",
      how: "La aldosterona se une a su receptor mineralocorticoide en las células principales, aumenta la expresión del canal de sodio apical (ENaC) y de la bomba Na⁺/K⁺, y el sodio se reabsorbe mientras el potasio sale a la luz. La ADH se une al receptor V2 y transloca acuaporina 2 a la membrana apical: el agua sigue al intersticio hipertónico.",
      trap: "Las células principales secretan potasio; las intercaladas tipo A secretan hidrogeniones. Si bloqueas la aldosterona, retienes potasio (hipercalemia) y pierdes sodio; no confundas con las tiazidas, que provocan hipocalemia.",
      source: "Ross 8e, cap. 20 (p. 757)",
    },
  ],
  fisiologia: [
    {
      term: "Aclaramiento plasmático (clearance)",
      essential:
        "El aclaramiento de una sustancia es el volumen de plasma que se limpia de ella por minuto: C = U × V / P. La inulina y la creatinina se usan para estimar la TFG; el PAH se usa para aproximar el flujo plasmático renal.",
      detail:
        "Para que el aclaramiento de una sustancia iguale a la TFG debe filtrarse libremente y no reabsorberse ni secretarse (inulina). Si el aclaramiento es menor que la TFG, la sustancia se reabsorbe (glucosa ≈ 0 en condiciones normales); si es mayor, se secreta (PAH, penicilina).",
      why: "Es la base de cómo se mide la función renal en la clínica: la creatinina sérica y las ecuaciones de TFG estimada son un atajo al mismo concepto.",
      how: "Si la TFG cae a la mitad, la creatinina sérica se duplica aproximadamente hasta alcanzar un nuevo estado estacionario; por eso la creatinina puede ser «normal» con una función renal ya reducida.",
      trap: "La glucosa tiene aclaramiento cero porque se reabsorbe por completo, pero en diabetes aparece en orina cuando se supera el umbral de transporte (≈ 180–200 mg/dL). El PAH no mide TFG porque también se secreta.",
      source: "Guyton 12e, cap. 28",
    },
    {
      term: "Sistema renina-angiotensina-aldosterona (SRAA)",
      essential:
        "Ante hipoperfusión renal, disminución de NaCl en la mácula densa o aumento del simpático β1, las células yuxtaglomerulares liberan renina. La angiotensina II resultante contrae las arteriolas, estimula la aldosterona y la ADH, activa la sed y favorece la retención de sodio y agua.",
      detail:
        "La renina convierte el angiotensinógeno hepático en angiotensina I; la ECA, sobre todo en el endotelio pulmonar, la convierte en angiotensina II. La aldosterona actúa en el túbulo distal y el conducto colector: reabsorbe sodio y secreta potasio e hidrogeniones. Los IECA y los ARA-II bloquean este eje y son pilares en hipertensión, insuficiencia cardíaca y nefropatía diabética.",
      why: "Es el principal sistema de defensa del volumen extracelular y de la presión arterial; su activación crónica sostiene la hipertensión y la insuficiencia cardíaca, y su bloqueo prolonga la vida en ambas.",
      how: "La angiotensina II se une a receptores AT1: vasoconstricción de la arteriola eferente (mantiene la TFG cuando la perfusión baja), liberación de aldosterona suprarrenal, liberación de ADH hipofisaria y activación del centro de la sed. Todo converge en retener sodio y agua.",
      trap: "La angiotensina II contrae preferentemente la arteriola EFERENTE; por eso un IECA puede bajar la TFG al inicio en un paciente con estenosis bilateral de la arteria renal. La renina no es lo mismo que la aldosterona: la renina es enzimática, la aldosterona es esteroidea.",
      source: "Guyton 12e, unidad V",
    },
  ],
  clinical: [
    "En la lesión renal aguda prerrenal (hipovolemia) el BUN/creatinina supera 20:1, el sodio urinario es bajo y la fracción excretada de sodio (FENa) es menor de 1 %; en la necrosis tubular aguda la FENa supera 2 % con cilindros granulosos.",
    "Síndrome nefrótico: proteinuria mayor de 3.5 g/día, hipoalbuminemia, edema e hiperlipidemia; síndrome nefrítico: hematuria con cilindros hemáticos, hipertensión y oliguria.",
    "Los cálculos de ácido úrico son radiolúcidos en la radiografía simple y suelen asociarse a gota; los de oxalato de calcio, los más frecuentes, son radiopacos.",
  ],
  questions: [
    {
      id: "uri-q7",
      subject: "fisiologia",
      level: "examen",
      q: "¿Por qué la depuración (aclaramiento) de inulina se usa para estimar la tasa de filtración glomerular?",
      options: [
        "Se filtra libremente y ni se reabsorbe ni se secreta",
        "Se filtra y además se secreta activamente en el túbulo proximal",
        "Se reabsorbe por completo en el túbulo distal",
        "Se produce en las células del túbulo proximal",
      ],
      answer: 0,
      explanation:
        "La inulina es un polímero de fructosa que se filtra libremente en el glomérulo y no se reabsorbe ni se secreta a lo largo de la nefrona: por eso todo lo que aparece en orina vino del filtrado y su aclaramiento (U × V / P) equivale a la TFG.",
      simple:
        "La inulina sirve como «marcador perfecto»: todo lo que se filtra sale en la orina, sin que el túbulo lo toque.",
      why: "Conocer la TFG permite ajustar dosis de fármacos y clasificar la enfermedad renal crónica.",
      trap: "La creatinina se acerca a la inulina, pero se secreta un poco en el túbulo proximal (su aclaramiento sobreestima ligeramente la TFG). El PAH se usa para el flujo plasmático renal porque se secreta.",
      source: "Guyton 12e, cap. 28",
    },
    {
      id: "uri-q8",
      subject: "fisiologia",
      level: "examen",
      q: "La furosemida actúa inhibiendo el cotransportador Na-K-2Cl en:",
      options: [
        "El túbulo contorneado proximal",
        "La rama descendente delgada del asa de Henle",
        "La rama gruesa ascendente del asa de Henle",
        "El conducto colector",
      ],
      answer: 2,
      explanation:
        "La furosemida y los demás diuréticos de asa bloquean el cotransportador Na-K-2Cl (NKCC2) de la rama gruesa ascendente del asa de Henle. Al abolir el gradiente medular, reducen la capacidad de concentrar la orina y provocan diuresis intensa con hipocalemia, hipocalcemia e hipomagnesemia.",
      simple:
        "Los diuréticos de asa actúan en el asa, en la rama gruesa ascendente, donde se construye la salmuera de la médula.",
      why: "La furosemida es el diurético de elección en el edema agudo de pulmón y en la insuficiencia renal aguda con sobrecarga.",
      trap: "Las tiazidas actúan en el túbulo distal (cotransportador Na-Cl) y la espironolactona en el conducto colector. La rama descendente delgada no tiene cotransportador NKCC2: es permeable al agua.",
      source: "Guyton 12e, cap. 32",
    },
    {
      id: "uri-q9",
      subject: "fisiologia",
      level: "repaso",
      q: "¿Qué estímulo disminuye directamente la secreción de renina por las células yuxtaglomerulares?",
      options: [
        "Aumento de la presión de perfusión renal",
        "Disminución del NaCl en la mácula densa",
        "Aumento de la actividad simpática β1",
        "Hipovolemia",
      ],
      answer: 0,
      explanation:
        "La renina se libera cuando la perfusión renal baja (como en la hipovolemia), cuando la mácula densa detecta menos NaCl o cuando aumenta el tono simpático β1. Un aumento de la presión de perfusión renal la frena por retroalimentación.",
      simple:
        "Si el riñón «siente» que le llega más sangre y más sal, apaga la renina; si le falta, la enciende.",
      why: "Este mecanismo explica por qué los IECA/ARA-II y los diuréticos tienen efectos sobre la presión arterial y la potasemia.",
      trap: "El aumento de NaCl en la mácula densa frena la renina; su disminución la estimula. La hipercalemia no estimula la renina: estimula la aldosterona directamente.",
      source: "Guyton 12e, unidad V",
    },
    {
      id: "uri-q10",
      subject: "histologia",
      level: "repaso",
      q: "¿Qué células del conducto colector reabsorben sodio y secretan potasio bajo la acción de la aldosterona?",
      options: [
        "Células intercaladas tipo alfa",
        "Podocitos",
        "Células principales",
        "Células mesangiales",
      ],
      answer: 2,
      explanation:
        "Las células principales del conducto colector aumentan la reabsorción de sodio (canales ENaC y bomba Na⁺/K⁺) y la secreción de potasio en respuesta a la aldosterona; también insertan acuaporina 2 con la ADH. Las intercaladas tipo alfa secretan H⁺ y las tipo beta, bicarbonato.",
      simple:
        "Principales: manejan sodio, potasio y agua. Intercaladas: manejan el pH.",
      why: "La espironolactona bloquea el receptor de aldosterona en estas células: ahorra potasio y puede causar hipercalemia.",
      trap: "Los podocitos están en la cápsula de Bowman y las células mesangiales en el glomérulo; ninguna está en el conducto colector.",
      source: "Ross 8e, cap. 20 (p. 757)",
    },
    {
      id: "uri-q11",
      subject: "anatomia",
      level: "repaso",
      q: "¿Cuál es el orden correcto de las estructuras del hilio renal de anterior a posterior?",
      options: [
        "Pelvis renal, vena renal, arteria renal",
        "Vena renal, arteria renal, pelvis renal",
        "Arteria renal, vena renal, pelvis renal",
        "Vena renal, pelvis renal, arteria renal",
      ],
      answer: 1,
      explanation:
        "En el hilio renal la vena renal es la estructura más anterior, la arteria renal queda en el plano intermedio y la pelvis renal es la más posterior. La regla «VAP» ayuda a recordarlo y concuerda con lo que se ve en un corte axial.",
      simple: "V-A-P: Vena, Arteria, Pelvis, de adelante hacia atrás.",
      why: "En cirugía renal y en imagen se usa esta relación para identificar las estructuras del pedículo y planear la nefrectomía.",
      trap: "La pelvis renal es posterior, no anterior. La vena renal izquierda es más larga y cruza por delante de la aorta.",
      source: "Moore 9e, cap. 5 (p. 707)",
    },
    {
      id: "uri-q12",
      subject: "anatomia",
      level: "examen",
      q: "En la pelvis femenina, ¿qué estructura arterial cruza por encima del uréter y puede lesionarlo durante una histerectomía?",
      options: [
        "Arteria uterina",
        "Arteria ovárica",
        "Arteria ilíaca externa",
        "Nervio obturador",
      ],
      answer: 0,
      explanation:
        "La arteria uterina cruza por delante y por encima del uréter a unos 1–2 cm del cuello uterino («el agua pasa bajo el puente»). Al ligar la arteria durante una histerectomía, el uréter es la estructura más susceptible de lesionarse. La arteria ovárica cruza más arriba, en la pelvis infundibular.",
      simple:
        "«El agua (uréter) pasa bajo el puente (arteria uterina)»: la arteria va por arriba del uréter.",
      why: "La lesión ureteral es la complicación urinaria más frecuente de la cirugía ginecológica; saber la relación anatómica la previene.",
      trap: "No es la arteria ovárica: esa cruza el uréter solo cerca del infundíbulo, más craneal. Y el nervio obturador no tiene relación con el uréter.",
      source: "Moore 9e, cap. 6 (p. 929)",
    },
    {
      id: "uri-q13",
      subject: "clinica",
      level: "clinico",
      q: "Un paciente con vómitos y diarrea de tres días presenta oliguria, BUN/creatinina de 28:1, sodio urinario de 10 mEq/L y FENa de 0.4 %. ¿Qué tipo de lesión renal aguda es más probable?",
      options: [
        "FENa mayor de 2 % con cilindros granulosos: necrosis tubular aguda",
        "Proteinuria mayor de 3.5 g/día: síndrome nefrótico",
        "FENa menor de 1 % y BUN/creatinina mayor de 20: lesión prerrenal por hipovolemia",
        "Leucocituria con bacterias: infección urinaria",
      ],
      answer: 2,
      explanation:
        "La hipovolemia reduce la perfusión renal y activa el eje renina-angiotensina-aldosterona, que reabsorbe sodio y urea con avidez: sodio urinario bajo, FENa menor de 1 % y BUN/creatinina mayor de 20. Es una lesión prerrenal que se corrige con volumen; si progresa, evoluciona a necrosis tubular aguda con FENa mayor de 2 % y cilindros granulosos.",
      simple:
        "Si el riñón está «sediento», se agarra al sodio: FENa < 1 % y BUN sube más que la creatinina = prerrenal.",
      why: "Distinguir prerrenal de necrosis tubular aguda cambia el tratamiento: líquidos y corregir la causa frente a soporte y vigilar la recuperación.",
      trap: "Los diuréticos ya administrados pueden elevar la FENa y simular una necrosis tubular. El BUN/creatinina mayor de 20 también aparece con sangrado digestivo o catabolismo alto.",
      source: "Guyton 12e, unidad V",
    },
    {
      id: "uri-q14",
      subject: "clinica",
      level: "clinico",
      q: "¿Cuál de los siguientes conjuntos de hallazgos caracteriza al síndrome nefrótico en un adulto?",
      options: [
        "Hematuria, hipertensión y oliguria con cilindros hemáticos",
        "Proteinuria mayor de 3.5 g/día, hipoalbuminemia, edema e hiperlipidemia",
        "Piuria, bacteriuria y disuria",
        "Hipercalcemia, acidosis metabólica y poliuria",
      ],
      answer: 1,
      explanation:
        "El síndrome nefrótico se define por proteinuria mayor de 3.5 g/día, hipoalbuminemia, edema e hiperlipidemia; se debe a lesión de los podocitos o de la membrana basal glomerular (nefropatía mínima, glomeruloesclerosis focal y segmentaria, nefropatía membranosa, diabetes). La opción de hematuria con hipertensión describe un síndrome nefrítico.",
      simple:
        "Nefrótico = «se fuga la proteína»: orina espumosa, edema, albúmina baja y colesterol alto.",
      why: "El edema nefrótico se explica por la hipoalbuminemia (baja presión oncótica) y por retención primaria de sodio; el tratamiento incluye IECA/ARA-II y diuréticos.",
      trap: "El síndrome nefrítico (hematuria, HTA, oliguria) no es lo mismo que el nefrótico, aunque algunos pacientes tengan datos de ambos. La proteinuria masiva no es característica del nefrítico.",
      source: "Ross 8e, cap. 20 (p. 757)",
    },
    {
      id: "uri-q15",
      subject: "clinica",
      level: "clinico",
      q: "¿Qué tipo de cálculo urinario es habitualmente radiolúcido en la radiografía simple de abdomen?",
      options: [
        "Oxalato de calcio",
        "Fosfato de calcio",
        "Ácido úrico",
        "Estruvita",
      ],
      answer: 2,
      explanation:
        "Los cálculos de ácido úrico son radiolúcidos en la radiografía simple (se ven como defecto de relleno en la pielografía o como imagen en la tomografía sin contraste) y se asocian a gota, dieta rica en purinas y orina ácida. Los de oxalato de calcio, fosfato y estruvita son radiopacos.",
      simple:
        "Si el cálculo no se ve en la radiografía pero causa cólico, piensa en ácido úrico (o en un cálculo de matriz/proteína).",
      why: "El cálculo de ácido úrico puede disolverse al alcalinizar la orina; los de estruvita se asocian a infección por bacterias productoras de ureasa (Proteus).",
      trap: "El oxalato de calcio es el cálculo más frecuente y es radiopaco. La cistina es radiolúcida o débilmente radiopaca; la tomografía sin contraste es el estándar para detectarlos todos.",
      source: "Guyton 12e, unidad V",
    },
    {
      id: "uri-q16",
      subject: "histologia",
      level: "examen",
      q: "Las células intercaladas tipo A del conducto colector participan en el equilibrio ácido-base mediante...",
      options: [
        "Reabsorción de sodio y secreción de potasio",
        "Secreción de H⁺ y reabsorción de bicarbonato",
        "Secreción de bicarbonato y reabsorción de H⁺",
        "Producción de renina",
      ],
      answer: 1,
      explanation:
        "Las células intercaladas tipo A o alfa tienen bomba de protones H⁺-ATPasa en su membrana apical y secretan hidrogeniones al tiempo que reabsorben bicarbonato, lo que acidifica la orina y compensa la acidosis metabólica. Las de tipo B hacen lo contrario (secretan bicarbonato). La reabsorción de sodio con secreción de potasio es función de las células principales.",
      simple:
        "Intercaladas A = «Acidifican»: sacan H⁺ y recuperan bicarbonato. Las principales manejan Na/K.",
      why: "La acidosis tubular renal distal se debe a disfunción de estas células: el paciente no puede acidificar la orina y desarrolla acidosis metabólica hiperclorémica con hipocalemia.",
      trap: "No confundas tipo A con tipo B: A secreta H⁺ (acidifica la orina), B secreta HCO3⁻ (alcaliniza). La renina la producen las células yuxtaglomerulares de la arteriola aferente.",
      source: "Ross 8e, cap. 20 (p. 757)",
    },
  ],
  flashcards: [
    {
      id: "uri-f7",
      subject: "fisiologia",
      front: "Aclaramiento plasmático: fórmula y usos",
      back: "C = U × V / P. Inulina o creatinina ≈ TFG; PAH ≈ flujo plasmático renal.",
      detail:
        "La glucosa tiene aclaramiento casi nulo porque se reabsorbe por completo.",
      source: "Guyton 12e, cap. 28",
    },
    {
      id: "uri-f8",
      subject: "fisiologia",
      front: "Segmento donde actúa la furosemida y su transportador",
      back: "Rama gruesa ascendente del asa de Henle; cotransportador Na-K-2Cl (NKCC2).",
      detail:
        "Inhibe el gradiente medular por contracorriente; causa hipocalemia, hipocalcemia e hipomagnesemia.",
      source: "Guyton 12e, cap. 32",
    },
    {
      id: "uri-f9",
      subject: "histologia",
      front: "Células principales vs intercaladas del conducto colector",
      back: "Principales: reabsorben Na y secretan K bajo aldosterona; reabsorben agua con ADH. Intercaladas A: secretan H⁺; B: secretan bicarbonato.",
      detail:
        "Las principales expresan ENaC y acuaporina 2; las intercaladas A tienen H⁺-ATPasa apical.",
      source: "Ross 8e, cap. 20 (p. 757)",
    },
    {
      id: "uri-f10",
      subject: "anatomia",
      front: "Hilio renal: orden de anterior a posterior",
      back: "Vena renal, arteria renal y pelvis renal (V-A-P).",
      detail:
        "La vena renal izquierda es más larga y cruza por delante de la aorta.",
      source: "Moore 9e, cap. 5 (p. 707)",
    },
    {
      id: "uri-f11",
      subject: "fisiologia",
      front: "Estímulos de la renina y efectos de la angiotensina II",
      back: "Renina: hipoperfusión renal, menor NaCl en la mácula densa y aumento del simpático β1. Angiotensina II: vasoconstricción (eferente), aldosterona, ADH y sed.",
      detail:
        "La ECA pulmonar convierte angiotensina I en angiotensina II; los IECA bloquean ese paso.",
      source: "Guyton 12e, unidad V",
    },
    {
      id: "uri-f12",
      subject: "clinica",
      front: "FENa en lesión renal aguda prerrenal vs necrosis tubular aguda",
      back: "Prerrenal: FENa < 1 % y BUN/creatinina > 20. Necrosis tubular aguda: FENa > 2 % con cilindros granulosos.",
      detail:
        "La hipovolemia activa la reabsorción ávida de sodio; la necrosis tubular pierde esa capacidad.",
      source: "Guyton 12e, unidad V",
    },
  ],
};
