import type { QuestionBoost } from "../question-enhance";

export const BOOST: Record<string, QuestionBoost> = {
  "end-q1": {
    simple:
      "La hipófisis vive en un hueco del hueso esfenoides, en pleno centro de la base del cráneo.",
    why: "Esa posición central explica por qué un tumor hipofisario comprime el quiasma óptico (ceguera de campos) y los senos cavernosos (pares craneales).",
    trap: "La lámina cribosa del etmoides deja pasar los filamentos olfatorios: no aloja la hipófisis.",
    mechanism:
      "La hipófisis (pituitaria) ocupa la fosa hipofisaria de la silla turca del esfenoides, cubierta arriba por el diafragma de la silla con un orificio para el tallo, y conectada al hipotálamo por el infundíbulo. Se relaciona lateralmente con los senos cavernosos (arteria carótida interna y pares III, IV, V1, V2, VI).",
    whyNot:
      "La lámina cribosa del etmoides da paso a los filamentos olfatorios hacia la nariz. La fosa yugular del occipital recibe la vena yugular interna. El conducto auditivo interno transmite los pares VII y VIII. Ninguna aloja la hipófisis.",
    keyPoint: "Hipófisis = silla turca del esfenoides, abrazada por los senos cavernosos.",
  },
  "end-q2": {
    simple:
      "Las paratiroides son cuatro bolitas pequeñas pegadas atrás de la tiroides.",
    why: "Por eso la cirugía de tiroides puede dañarlas y provocar hipocalcemia (hormigueos, tetania) en el posoperatorio.",
    trap: "No están en el istmo ni en el mediastino: casi siempre hay 4 en la cara posterior de los lóbulos tiroideos.",
    mechanism:
      "Habitualmente cuatro glándulas paratiroides (dos superiores y dos inferiores), del tamaño de un chícharo, se apoyan en la cara posterior de los lóbulos tiroideos dentro de la vaina visceral, irrigadas por la tiroidea inferior. Secretan PTH para elevar el calcio. Su variabilidad de posición (pueden descender al mediastino) importa cuando un adenoma no se encuentra en cirugía.",
    whyNot:
      "El istmo tiroideo está por delante de la tráquea y ahí no se localizan las paratiroides. Los músculos infrahioideos y el mediastino posterior son otras regiones: solo de forma ectópica pueden descender al mediastino, no es su localización habitual.",
    keyPoint: "Paratiroides: 4 glándulas detrás de los lóbulos tiroideos (cuidarlas en la cirugía).",
  },
  "end-q3": {
    simple:
      "La calcitonina, que baja el calcio, la fabrican las células C metidas entre los folículos.",
    why: "Su contraparte es la PTH (sube el calcio): entender el par aclara todo el control del calcio.",
    trap: "Las células foliculares producen T3 y T4; no calcitonina.",
    mechanism:
      "Las células parafoliculares (C) del tiroides, de origen en la cresta neural, están intercaladas entre los folículos y secretan calcitonina ante la hipercalcemia: inhibe los osteoclastos y reduce el calcio sérico. Las células foliculares, en cambio, forman los folículos y producen T3 y T4 bajo TSH.",
    whyNot:
      "Las células foliculares sintetizan hormonas tiroideas (T3/T4), no calcitonina. Las células acidófilas son de la adenohipófisis (GH y prolactina). Las cromafines están en la médula suprarrenal y secretan catecolaminas.",
    keyPoint: "Célula C (parafolicular) = calcitonina = baja el calcio. Folicular = T3/T4.",
  },
  "end-q4": {
    simple:
      "La insulina es la llave que abre la puerta de la célula para que entre la glucosa.",
    why: "Su falta (diabetes 1) o su ineficacia (tipo 2) eleva la glucosa; el glucagón hace lo contrario.",
    trap: "Aumentar glucogenólisis y lipólisis es del glucagón (y la adrenalina), no de la insulina.",
    mechanism:
      "La insulina, de las células beta, se une a su receptor tirosina cinasa y moviliza GLUT4 a la membrana del músculo y del adipocito (captación de glucosa), estimula glucogénesis, lipogénesis y síntesis proteica, e inhibe la glucogenólisis y la gluconeogénesis: baja la glucosa plasmática. En el hígado además inhibe la producción de glucosa.", whyNot:
      "Aumentar la glucogenólisis hepática libera glucosa: es efecto del glucagón. Estimular la lipólisis adiposa es también del glucagón y de las catecolaminas. Elevar la glucosa en ayuno es lo opuesto a la insulina, que es hipoglucemiante.",
    keyPoint: "Insulina: mete glucosa al músculo y grasa (GLUT4) y baja la glucemia. El glucagón la sube.",
  },
  "end-q5": {
    simple:
      "La PTH sube el calcio sacándolo del hueso, guardándolo en el riñón y abriendo la absorción intestinal vía vitamina D.",
    why: "Con calcio bajo, la PTH es el salvavidas: sin ella hay tetania; con exceso, piedras renales y huesos frágiles.",
    trap: "Estimular la calcitonina y excretar calcio bajarían el calcio, no lo subirían.",
    mechanism:
      "La PTH, de las células principales paratiroideas ante hipocalcemia, actúa en tres frentes: aumenta la resorción ósea (indirectamente, vía RANKL en osteoblastos/osteoclastos), incrementa la reabsorción tubular de calcio y la excreción de fosfato en el riñón, y estimula la 1-alfa-hidroxilasa renal para activar la vitamina D, que aumenta la absorción intestinal de calcio. Resultado neto: calcemia alta, fosfatemia baja.",
    whyNot:
      "Inhibir la vitamina D reduciría aún más el calcio: la PTH justamente la activa. Estimular calcitonina sería el mecanismo opuesto (bajar el calcio). Aumentar la excreción renal de calcio lo perdería: la PTH la disminuye.",
    keyPoint: "PTH: sube calcio (hueso + riñón + vitamina D) y baja fósforo.",
  },
  "end-q6": {
    simple:
      "Sin corteza suprarrenal falta cortisol y aldosterona: piel oscura, sodio bajo y potasio alto.",
    why: "Reconocerlo importa: una crisis addisoniana (shock por estrés) mata si no se trata con esteroide.",
    trap: "Hipertensión con aldosterona alta y estrías purpúreas describen Cushing, el exceso, no la insuficiencia.",
    mechanism:
      "En la insuficiencia suprarrenal primaria (Addison) se destruye la corteza: falta cortisol (hipoglucemia, debilidad, astenia) y aldosterona (pérdida de Na+ y retención de K+, hipotensión, acidosis). La ausencia de cortisol elimina la retroalimentación sobre la hipófisis: sube la ACTH y su precursor POMC, que pigmenta la piel (hiperpigmentación, más en pliegues y mucosa).", whyNot:
      "Hipernatremia e hipopotasemia ocurren con exceso de mineralocorticoides, lo contrario. Hipertensión con aldosterona alta es hiperaldosteronismo primario. Hiperglucemia con estrías purpúreas es Cushing. Ninguno describe la insuficiencia primaria.",
    keyPoint: "Addison: hiperpigmentación (ACTH alta) + hiponatremia + hiperpotasemia + hipotensión.",
  },
  "end-q7": {
    mechanism:
      "El quiasma óptico descansa arriba de la hipófisis, sobre el diafragma de la silla. En él cruzan las fibras nasales de cada retina, que conducen el campo visual TEMPORAL de ambos ojos: un macroadenoma que crece centralmente desde abajo comprime esas fibras cruzadas y produce hemianopsia bitemporal (pérdida de los dos lados externos del campo), a veces con atrofia óptica. Es una de las presentaciones clásicas del macroadenoma hipofisario, junto con cefalea y los síntomas hormonales.", whyNot:
      "La hemianopsia homónima derecha indica lesión retroquiasmática izquierda (tracto, radiación o corteza), no compresión central del quiasma. La pérdida de visión central de un ojo sugiere lesión macular o del nervio óptico. La amaurosis monocular transitoria sugiere isquemia carotídea o de la arteria oftálmica.",
    keyPoint: "Tumor hipofisario arriba → comprime quiasma → hemianopsia bitemporal.",
  },
  "end-q8": {
    mechanism:
      "El páncreas es retroperitoneal en la cabeza, cuello y cuerpo, con la cabeza abrazada por el asa en C del duodeno y la cola (única porción intraperitoneal) llegando al hilio del bazo con los vasos esplénicos. Esa anatomía explica la ictericia obstructiva de los tumores de cabeza (comprimen el colédoco) y el riesgo de sangrado al resecar la cola (vasos esplénicos), además de su relación con la vena mesentérica superior y la porta.", whyNot:
      "No es intraperitoneal en toda su extensión: solo la cola. No tiene la cola en el hilio hepático ni la cabeza en el bazo: están invertidos. Y no está por delante del peritoneo entre colon ascendente y pared abdominal: es un órgano retroperitoneal de la línea media-alta.",
    keyPoint: "Páncreas: cabeza en el asa del duodeno, cola en el hilio del bazo (la única intraperitoneal).",
  },
  "end-q9": {
    mechanism:
      "Las células principales son el componente más abundante de la paratiroides: pequeñas, con núcleo central y gránulos de PTH, reguladas por el calcio plasmático (más PTH cuando hay hipocalcemia). Las oxífilas se ven después de la pubertad: grandes, acidófilas, ricas en mitocondrias y sin función secretora conocida de PTH. En una biopsia intraoperatoria se identifica la paratiroides por células principales mezcladas con adipocitos, a diferencia de la tiroides folicular.", whyNot:
      "Las oxífilas no secretan PTH (su papel secretor no está establecido). Las células C pertenecen al tiroides y secretan calcitonina. Las foliculares también son del tiroides y producen T3/T4. Solo la principal produce PTH.",
    keyPoint: "Paratiroides: principal = PTH. Oxífila = grande, mitocondrias, sin PTH. C = calcitonina (tiroides).",
  },
  "end-q10": {
    mechanism:
      "Las células beta son el 60–70% de los islotes de Langerhans, ocupan el centro y secretan insulina (ante glucosa alta, con GLUT2 y glucocinasa como sensores). Las alfa (glucagón) son periféricas y minoritarias, las delta (somatostatina) y PP aún menos. En diabetes tipo 1 hay destrucción autoinmune selectiva de beta; en tipo 2, resistencia periférica más disfunción progresiva de beta.", whyNot:
      "La célula alfa secreta glucagón pero no es la más abundante (es la segunda). Delta (somatostatina) y PP son poblaciones pequeñas de la periferia. La más numerosa y central es la beta, productora de insulina.",
    keyPoint: "Islote: beta (insulina) es la más abundante y central; alfa periférica (glucagón).",
  },
  "end-q11": {
    mechanism:
      "La zona glomerulosa responde sobre todo a angiotensina II (por la cascada renina-angiotensina cuando baja la perfusión o el sodio) y a hiperpotasemia (la despolarización de la glomerulosa abre canales de calcio y estimula la aldosterona sintasa). La aldosterona retiene Na+ y elimina K+ e H+ en el conducto colector. La ACTH tiene un efecto menor y transitorio; por eso en insuficiencia hipofisaria la aldosterona suele conservarse (no hay hiponatremia por hipoaldosteronismo en el hipopituitarismo típico).", whyNot:
      "La TSH no estimula la aldosterona (actúa sobre el tiroides). La insulina y la somatostatina no son estímulos principales. La PTH y la calcitonina regulan calcio, no aldosterona. Los estímulos dominantes son angiotensina II y K+.",
    keyPoint: "Aldosterona: angiotensina II + potasio alto. No depende principalmente de ACTH.",
  },
  "end-q12": {
    mechanism:
      "La GH actúa en dos formas: directa sobre el metabolismo (lipólisis, gluconeogénesis, resistencia a la insulina) y, sobre todo para el crecimiento lineal, estimulando al hígado a producir IGF-1 (somatomedina C), que actúa sobre condrocitos y osteoblastos de la placa epifisaria. El exceso antes del cierre da gigantismo, después da acromegalia; el déficit da talla baja.", whyNot:
      "La insulina no media el crecimiento lineal de la placa (en exceso causa el síndrome de exceso de crecimiento desproporcionado, pero no es la vía de la GH). El cortisol inhibe el crecimiento a dosis altas. La prolactina actúa en la glándula mamaria y lactancia, no en la placa epifisaria.",
    keyPoint: "GH crece el hueso vía IGF-1 hepático (somatomedina C) sobre la placa epifisaria.",
  },
  "end-q13": {
    mechanism:
      "El cortisol, de la zona fascicular, es la hormona del estrés: induce gluconeogénesis hepática desde aminoácidos, moviliza aminoácidos del músculo (catabolismo proteico), estimula la lipólisis, inhibe la inflamación y la respuesta inmune, y tiene efecto permisivo para catecolaminas y glucagón. En exceso: Cushing (hiperglucemia, atrofia muscular, osteoporosis, piel fina). En déficit: hipoglucemia, hipotensión, fatiga.", whyNot:
      "Aumentar la captación de glucosa en músculo es efecto de la insulina: el cortisol hace lo contrario y sube la glucemia. Estimular la síntesis proteica en la mayoría de tejidos no es su patrón: predomina el catabolismo proteico (salvo en el hígado). Reducir la reabsorción de agua libre describe la acción de la ADH.",
    keyPoint: "Cortisol: gluconeogénesis + catabolismo proteico y graso + antiinflamatorio.",
  },
  "end-q14": {
    mechanism:
      "El cuadro clínico es síndrome de Cushing. Con cortisol libre urinario alto y ACTH suprimida, el exceso es independiente de la hipófisis: lesión suprarrenal autónoma (adenoma o carcinoma) o glucocorticoides exógenos (la causa más frecuente en la práctica). Con ACTH alta o inapropiadamente normal habría que pensar en adenoma hipofisario (enfermedad de Cushing) o fuente ectópica. La distinción define el estudio (RM hipofisaria, cateterismo de senos petrosos, TC suprarrenal) y el tratamiento.", whyNot:
      "La enfermedad de Addison es el déficit (hipotensión, hiperpigmentación, hiperpotasemia), lo opuesto. La enfermedad de Cushing por adenoma hipofisario cursa con ACTH elevada o normal, no suprimida. El feocromocitoma produce catecolaminas (hipertensión paroxística, sudoración), no cortisol.",
    keyPoint: "Cushing con ACTH suprimida = origen suprarrenal (o esteroides exógenos).",
  },
  "end-q15": {
    mechanism:
      "T4 libre baja con TSH alta define hipotiroidismo primario: falla la tiroides y la hipófisis compensa aumentando TSH (retroalimentación negativa perdida). La causa más común en México es la tiroiditis de Hashimoto, autoinmune, con anti-TPO. Síntomas: bradipsiquia, intolerancia al frío, estreñimiento, piel seca, aumento de peso, bradicardia. Tratamiento con levotiroxina y seguimiento por TSH.", whyNot:
      "El hipertiroidismo (Graves) tendría T4 alta y TSH suprimida, con intolerancia al calor y pérdida de peso. El hipotiroidismo central tendría T4 baja pero TSH normal o baja (falla la hipófisis). El bocio multinodular tóxico es hipertiroideo. La combinación T4 baja + TSH alta solo encaja con primario.",
    keyPoint: "T4 baja + TSH alta = hipotiroidismo primario (Hashimoto lo más frecuente).",
  },
  "end-q16": {
    mechanism:
      "Hipercalcemia con hipofosfatemia y PTH elevada (o inapropiadamente normal) es el patrón del hiperparatiroidismo primario, causado en 80–85% por un único adenoma paratiroideo. La PTH moviliza calcio del hueso (dolor óseo, osteoporosis), aumenta su reabsorción renal (litiasis) y activa la vitamina D; el fósforo baja por su excreción renal aumentada. Síntomas: litiasis, dolor óseo, estreñimiento, somnolencia, depresión («piedras, huesos, lamentos»). La paratiroidectomía suele curar.", whyNot:
      "El secundario (insuficiencia renal crónica) tiene PTH alta pero calcio bajo o normal y fósforo alto: lo contrario de aquí. El hipoparatiroidismo posquirúrgico da hipocalcemia. La intoxicación por vitamina D sube calcio y fósforo y suprime la PTH. La tríada calcio alto + fósforo bajo + PTH alta apunta al primario.",
    keyPoint: "Ca alto + P bajo + PTH alta = hiperparatiroidismo primario (adenoma).",
  },
  "h-q13_1": {
    mechanism:
      "En el control autocrino la hormona actúa sobre receptores de la misma célula que la produce: retroalimentación rápida y local (común en linfocitos activados, factores de crecimiento y células tumorales). El paracrino actúa sobre células vecinas (difusión local) y el endocrino viaja por la sangre a distancia. El esquema (c) muestra la señal regresando a su célula de origen.", whyNot:
      "El control endocrino (a) es el de la hormona que viaja por sangre hasta un órgano diana lejano. El paracrino (b) es el de la célula vecina. El exocrino vierte a la superficie por un conducto, no es control hormonal interno. La pregunta pide el receptor en la misma célula: autocrino.",
    keyPoint: "Autocrino = misma célula · paracrino = vecina · endocrino = por la sangre.",
  },
  "h-q13_2": {
    mechanism:
      "Las hormonas esteroideas (cortisol, aldosterona, testosterona, estrógenos, progesterona) derivan del colesterol por la esteroidogénesis mitocondrial y del retículo endoplásmico liso, y se producen en la corteza suprarrenal, las gónadas y la placenta. Por su naturaleza liposoluble atraviesan la membrana, viajan unidas a proteínas transportadoras y actúan en receptores intracelulares/nucleares que regulan genes; no se guardan en vesículas.", whyNot:
      "Las hormonas derivadas de aminoácidos son las tiroideas y las catecolaminas (tirosina), no esteroideas. Los péptidos hidrosolubles de la adenohipófisis (GH, FSH…) tampoco son esteroides. La neurohipófisis secreta péptidos (ADH y oxitocina), no esteroides del ácido araquidónico (esos son eicosanoides paracrinos).",
    keyPoint: "Esteroideas = colesterol + gónadas/corteza suprarrenal (+ placenta): liposolubles, receptores nucleares.",
  },
  "h-q13_3": {
    mechanism:
      "El hipotálamo conecta con la adenohipófisis por el sistema porta hipofisario: neuronas parvocelulares liberan factores (CRH, TRH, GnRH, GHRH, dopamina) a la eminencia media y llegan por vasos a regularla. Con la neurohipófisis la conexión es axónica: neuronas magnocelulares (supraópticas y paraventriculares) bajan sus axones amielínicos y liberan ADH y oxitocina desde los cuerpos de Herring.", whyNot:
      "Invertirlo (adenohipófisis por axones, neurohipófisis por conductos biliares) es falso: la neurohipófisis recibe axones, no conductos biliares. No se conectan solo por uniones estrechas: hay vías porta y axónica. Sí existe conexión anatómica: tallo infundibular y vascular.",
    keyPoint: "Adenohipófisis: vía porta (sangre). Neurohipófisis: axones directos. Nunca al revés.",
  },
  "h-q13_4": {
    mechanism:
      "En la adenohipófisis, las acidófilas (rosadas) producen GH (somatotropina) y prolactina (PRL): «SO-LAS». Las basófilas (moradas, PAS positivas por ser glucoproteínas) producen ACTH, TSH, FSH y LH: «CON-TI-GO». Las cromófobas son células en reposo o poco granulosas. GH y PRL son proteínas simples, mientras que TSH, FSH y LH son glucoproteínas y ACTH un péptido de la POMC, con tinción basófila.", whyNot:
      "La oxitocina y la ADH se almacenan en la neurohipófisis (no se tiñen en la adenohipófisis) y la melatonina es pineal, la calcitonina tiroidea. Intercambiar ACTH/TSH con GH/PRL invierte los colores: esos son basófilos. Y las cromófobas no producen cortisol/aldosterona: esos son esteroides de la corteza suprarrenal.",
    keyPoint: "Acidófilas = GH + PRL («SO-LAS»). Basófilas = ACTH, TSH, FSH, LH («CON-TI-GO»).",
  },
  "h-q13_5": {
    mechanism:
      "La neurohipófisis no sintetiza hormonas: almacena las que bajan por axones desde los núcleos hipotalámicos (ADH del supraóptico, oxitocina del paraventricular) dentro de los cuerpos de Herring, dilataciones axonales llenas de neurosecreción listas para exocitosis capilar. Los pituicitos son células gliales de sostén con GFAP, semejantes a astrocitos, sin función secretora hormonal.", whyNot:
      "Los cuerpos de Herring no son folículos con coloide (eso es tiroides) y los pituicitos no secretan TSH (eso es de la adenohipófisis). No son calcificaciones ni capilares fenestrados: los cuerpos de Herring son dilataciones axonales. Y los pituicitos no producen insulina (eso es del páncreas).",
    keyPoint: "Neurohipófisis = almacén: cuerpos de Herring con ADH/oxitocina; pituicitos = glía GFAP.",
  },
  "h-q13_6": {
    mechanism:
      "Los pinealocitos secretan melatonina en la oscuridad: la luz inhibe la vía retino-hipotalámica-simpática que la frena. Así ajusta el ritmo circadiano y regula el sueño. Las arenillas o cuerpos arenáceos son concreciones de carbonato y fosfato de calcio que aumentan con la edad y sirven como referencia radiológica en la glándula pineal, no son patológicas por sí mismas.", whyNot:
      "La calcitonina es tiroidea, y el colágeno tipo IV no forma arenillas. La adrenalina es suprarrenal-medular y el glucógeno no calcifica. El cortisol es suprarrenal y la bilirrubina pigmenta la piel y la bilis, no la pineal.",
    keyPoint: "Pineal: melatonina en la oscuridad + arenillas de CaCO3/CaPO4 que crecen con la edad.",
  },
  "h-q13_7": {
    mechanism:
      "Las células foliculares (epitelio cúbico simple alrededor del coloide) sintetizan T3 y T4 bajo TSH, y las células parafoliculares (C), intercaladas entre folículos, secretan calcitonina ante hipercalcemia (inhibe osteoclastos: baja el calcio). Juntas ilustran el doble papel tiroideo: metabolismo (T3/T4) y freno del calcio (calcitonina).", whyNot:
      "Las células principales con oxífilas y PTH son de la paratiroides, no del tiroides. Los espongiocitos son de la corteza suprarrenal (fascicular) y las células C no secretan cortisol. Invertir foliculares y C (folicular = calcitonina) es el error clásico.",
    keyPoint: "Folicular = T3/T4 · C/parafolicular = calcitonina. No las inviertas.",
  },
  "h-q13_8": {
    mechanism:
      "Las células principales paratiroideas sintetizan PTH (hormona hipercalcemiante): moviliza calcio del hueso, aumenta su reabsorción renal y activa la vitamina D para absorberlo en el intestino. Las oxífilas son grandes, acidófilas, ricas en mitocondrias, sin función secretora activa conocida, y los adipocitos aumentan con la edad dentro de la glándula.", whyNot:
      "La calcitonina (hipocalcemiante) la producen las células C del tiroides, no las principales. La aldosterona es de la corteza suprarrenal glomerular. La somatostatina es de las células delta del páncreas (y del hipotálamo). Ninguna está en la paratiroides.",
    keyPoint: "Principal = PTH = sube el calcio. Oxífila = mitocondrias, sin PTH.",
  },
  "h-q13_9": {
    mechanism:
      "Regla «SALT-SUGAR-SEX» de fuera a dentro: glomerular → mineralocorticoides (aldosterona, regulada por angiotensina II y K+); fascicular → glucocorticoides (cortisol, regulado por ACTH) con los espongiocitos claros más gruesos; reticular → gonadocorticoides (DHEA, androstenediona). La médula, en el centro, produce catecolaminas. Cada capa expresa enzimas esteroidogénicas distintas.", whyNot:
      "La adrenalina no sale de la corteza: es de la médula (cromafines), y la aldosterona no está en la fascicular sino en la glomerular. Invertir cortisol y andrógenos mezcla las zonas internas, y la insulina es pancreática: no hay insulina en la corteza suprarrenal. La PTH es paratiroidea y la calcitonina tiroidea.",
    keyPoint: "De afuera a dentro: SALT (aldosterona) → SUGAR (cortisol) → SEX (andrógenos).",
  },
  "h-q13_10": {
    mechanism:
      "Las células cromafines de la médula suprarrenal son neuronas simpáticas posganglionares modificadas, de cresta neural: reciben acetilcolina de las fibras simpáticas preganglionares y liberan catecolaminas directamente a la sangre. El cortisol que baja de la corteza induce la enzima PNMT, que convierte noradrenalina en adrenalina: por eso la proporción final es ~80% adrenalina y ~20% noradrenalina.", whyNot:
      "Las células principales son paratiroideas (PTH) y no producen cortisol ni aldosterona (eso es la corteza). Los pituicitos son glía de la neurohipófisis, no secretan oxitocina (eso son los axones hipotalámicos). Los pinealocitos producen melatonina en la pineal. La proporción de catecolaminas es 80/20 a favor de la adrenalina.",
    keyPoint: "Médula suprarrenal: cromafines → 80% adrenalina, 20% noradrenalina.",
  },
  "h-q13_11": {
    mechanism:
      "La tiroides es inconfundible por sus folículos esféricos llenos de coloide eosinófilo homogéneo (reserva hormonal extracelular) rodeados de epitelio cúbico; la paratiroides es sólida, sin folículos de coloide, con cordones compactos de células principales pequeñas, grupos de oxífilas rosadas y adipocitos claros intercalados. Esa diferencia refleja su fisiología: la tiroides almacena tiroglobulina para semanas, mientras la paratiroides secreta PTH minuto a minuto según el calcio.", whyNot:
      "Invertir la descripción (tiroides sólida con adipocitos, paratiroides con coloide) es el error típico. Los islotes de Langerhans y acinos serosos son páncreas, no estas glándulas. La tiroides sí tiene células epiteliales y capilares fenestrados: los necesita para secretar.",
    keyPoint: "Tiroides = folículos con coloide. Paratiroides = cordones sólidos + adipocitos, sin coloide.",
  },
  "h-q13_12": {
    mechanism:
      "La adenohipófisis (pars distalis) es epitelio glandular: nidos y cordones de células acidófilas (rosas), basófilas (moradas) y cromófobas, con capilares fenestrados. La neurohipófisis (pars nervosa) es tejido nervioso: fondo pálido y fibrilar de axones amielínicos, pituicitos y cuerpos de Herring, sin células productoras de hormonas propias. Esa diferencia refleja su origen embriológico: la adenohipófisis viene de la bolsa de Rathke (ectodermo oral) y la neurohipófisis del neuroectodermo.", whyNot:
      "Invertir los aspectos (adenohipófisis fibrilar sin células) es falso: es epitelial. Los corpúsculos de Hassall son del timo, no de la hipófisis. La neurohipófisis no tiene epitelio cilíndrico ciliado: son axones.",
    keyPoint: "Adenohipófisis = glándula (células rosas/moradas). Neurohipófisis = nervio (hilos pálidos + Herring).",
  },
  "h-q13_13": {
    mechanism:
      "De fuera a dentro: la glomerular forma arcos ovoides subcapsulares; la fascicular, la más gruesa (~80%), muestra cordones rectos y paralelos de espongiocitos grandes y muy pálidos porque sus gotitas de colesterol se disuelven en H&E; la reticular, oscura, forma cordones internos entrelazados. En la médula, las cromafines. El colesterol guardado explica el aspecto espumoso: las células esteroidogénicas no guardan la hormona en gránulos.", whyNot:
      "Los folículos con coloide son tiroides, no corteza suprarrenal, y los islotes de Langerhans son páncreas. Las células cromafines están en la médula, no en la fascicular. Y las tres zonas NO tienen el mismo patrón: cada una se ve distinta.",
    keyPoint: "Fascicular = cordones rectos pálidos y espumosos (la más gruesa). Glomerular = arcos. Reticular = oscura.",
  },
  "h-q13_14": {
    mechanism:
      "La tiroides es única: guarda su prohormona (tiroglobulina yodada) fuera de las células, en el coloide. La peroxidasa tiroidea yoda los residuos de tirosina en la luz folicular. Al recibir TSH, la célula folicular endocita el coloide y los lisosomas escinden T3 y T4, que salen a la sangre por la cara basal. Por eso la reserva dura semanas.", whyNot:
      "La yodación no ocurre en la mitocondria ni se guarda como colesterol libre. La peroxidasa actúa en el coloide, no en los capilares, y las células C secretan calcitonina, no T4. El coloide no sale entero a los linfáticos: entra en la célula folicular para ser digerido en los lisosomas.",
    keyPoint: "Yodación extracelular en el coloide → endocitosis → lisosoma corta T3/T4 → sangre.",
  },
  "h-q13_15": {
    mechanism:
      "La zona fascicular, capa más gruesa de la corteza, se organiza en cordones paralelos de espongiocitos vacuolados (guardan colesterol para esteroidogénesis) y secreta cortisol bajo el estímulo de la ACTH hipofisaria. Sus gotitas lipídicas se ven claras en H&E porque los solventes las disuelven.", whyNot:
      "Los arcos subcapsulares con aldosterona son la glomerular (angiotensina II), no la fascicular, y el vago no regula la adrenalina medular (es el simpático). Las células cromafines reticulares secretan catecolaminas, no aldosterona, y los folículos con coloide son del tiroides, no de la suprarrenal.",
    keyPoint: "Fascicular = cordones rectos pálidos + cortisol regulado por ACTH.",
  },
  "h-q13_16": {
    trap: "En el bocio por déficit de yodo el coloide se acumula y los folículos crecen y se distienden, con epitelio que va de hiperplasia a involución: no hay destrucción tiroidea.",
    mechanism:
      "Sin yodo no hay T3/T4, desaparece la retroalimentación negativa sobre la adenohipófisis, la TSH sube de forma crónica y produce hipertrofia e hiperplasia del epitelio folicular con acumulación de coloide: el bocio compensador. Los folículos se ven grandes y distendidos, con epitelio a veces hiperplásico y coloide abundante.", whyNot:
      "La calcitonina no estimula la zona reticular suprarrenal. La somatostatina no destruye el coloide: la pregunta trata de la TSH elevada. Los tirocitos no se transforman en células oxífilas paratiroideas: son órganos y linajes distintos.",
    keyPoint: "Déficit de yodo → menos T3/T4 → TSH alta → bocio con folículos distendidos.",
  },
  "h-q13_17": {
    trap: "La atrofia es de la corteza (fascicular y reticular), no de la médula: las catecolaminas no dependen de ACTH.",
    mechanism:
      "Los glucocorticoides exógenos inhiben por retroalimentación negativa la CRH hipotalámica y la ACTH hipofisaria. La ACTH mantiene el trofismo de la fascicular y reticular (la glomerular depende más de angiotensina II y K+): sin estímulo trófico, se atrofian. Por eso los esteroides crónicos deben retirarse gradualmente: suspender bruscamente puede desencadenar insuficiencia suprarrenal aguda.", whyNot:
      "No destruyen los cuerpos de Herring de la neurohipófisis (almacén de ADH/oxitocina). No agotan la adrenalina medular ni convierten la glomerular en tejido adiposo pardo: el efecto es atrofia cortical por falta de ACTH.",
    keyPoint: "Esteroides exógenos → frenan CRH/ACTH → atrofia de fascicular y reticular: retirarlos despacio.",
  },
};
