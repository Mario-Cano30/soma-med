import type { QuestionBoost } from "../question-enhance";

export const BOOST: Record<string, QuestionBoost> = {
  "rep-q1": {
    simple:
      "El embarazo ectópico casi siempre se atora en la ampolla: es el pedazo más ancho de la trompa y justo donde ocurre la fecundación.",
    why: "Si el embrión se implanta donde nació (la ampolla fecundada), no tiene forma de llegar al útero y la trompa se rompe al crecer.",
    trap: "No confundas: el istmo es angosto y el embarazo cervical (en el cuello) existe, pero es rarísimo.",
    mechanism:
      "La ampolla es el segmento distal más ancho y el sitio habitual de la fecundación; cuando el transporte tubárico falla (daño ciliar, inflamación pélvica), el blastocisto se implanta en la mucosa tubárica. La pared de la trompa no puede distenderse como el miometrio: el trofoblasto erosiona y la rompe, con hemoperitoneo.",
    whyNot:
      "El istmo es el segmento estrecho cercano al útero: también puede implantarse ahí, pero es menos frecuente. El cuello uterino alberga el raro embarazo cervical y el fondo es el sitio normal del embarazo intrauterino, no del ectópico.",
    keyPoint:
      "Ectópico = ampolla en la gran mayoría de los casos; fecundación e implantación comparten sitio.",
  },
  "rep-q2": {
    simple:
      "El deferente es el tubo que saca a los espermatozoides del epidídimo y los lleva hasta la pelvis para juntarse con el líquido seminal.",
    why: "Ordenar cada conducto en su sitio evita confundir vasectomía (sección del deferente) con cirugía de la uretra o de la próstata.",
    trap: "El conducto eyaculador es el tramo final ya dentro de la próstata; la uretra esponjosa está en el pene.",
    mechanism:
      "Los espermatozoides maduros salen de la cola del epidídimo, ascienden por el deferente dentro del cordón espermático, cruzan el anillo inguinal profundo, bajan a la pelvis y se unen a la vesícula seminal formando el conducto eyaculador, que desemboca en la uretra prostática.",
    whyNot:
      "La uretra esponjosa recorre el pene y expulsa orina y semen, pero no conecta con el epidídimo. El eyaculador es posterior y prostático. El túbulo seminífero está dentro del testículo: ahí se forman los espermatozoides, no se transportan fuera de él.",
    keyPoint:
      "Orden: epidídimo → deferente → eyaculador → uretra. La vasectomía corta el deferente.",
  },
  "rep-q3": {
    simple:
      "Las células de Sertoli forman una pared con cierre hermético que divide el túbulo en dos: afuera quedan las células más jóvenes y adentro se protegen las que van madurando.",
    why: "La barrera crea un ambiente controlado para la meiosis y evita que el sistema inmune ataque a los espermatozoides, que aparecen recién en la pubertad.",
    trap: "Leydig produce testosterona en el intersticio; no forma ninguna barrera tubular.",
    mechanism:
      "Las uniones estrechas entre células de Sertoli adyacentes dividen el epitelio seminífero en compartimento basal (espermatogonias y espermatocitos tempranos) y adluminal (meiosis y espermiogénesis). Además, Sertoli nutre a las células germinales, fagocita los cuerpos residuales y secreta el fluido tubular y la proteína transportadora de andrógenos.",
    whyNot:
      "Leydig está en el intersticio y fabrica testosterona: no cierra uniones entre células. El espermatocito es un producto dentro del túbulo, no el cemento que lo divide. La célula mioide envuelve el túbulo por fuera y lo contrae, pero no crea compartimentos internos.",
    keyPoint:
      "Sertoli = barrera y nodriza: separa, alimenta y protege a los espermatozoides en desarrollo.",
  },
  "rep-q4": {
    simple:
      "El cuerpo lúteo es la fábrica de progesterona que mantiene el endometrio listo para un posible embarazo.",
    why: "Sin progesterona lútea el endometrio no se sostiene y se desprende: por eso su caída marca el inicio de la menstruación.",
    trap: "La hCG no la hace el cuerpo lúteo: la fabrica el trofoblasto del embrión para «rescatar» al cuerpo lúteo.",
    mechanism:
      "Tras la ovulación, la teca interna y la granulosa del folículo se luteinizan: la progesterona (principal producto) y los estrógenos mantienen el endometrio secretor. Si no hay fecundación, el cuerpo lúteo involuciona en unos 10–14 días, cae la progesterona y sobreviene la menstruación; si hay embarazo, la hCG lo mantiene funcionando.",
    whyNot:
      "La FSH es hipofisaria y actúa al inicio del ciclo sobre el folículo: no es un producto lúteo. La hCG es trofoblástica. La testosterona es andrógeno testicular (y precursor en la teca), pero no es la secreción característica del cuerpo lúteo.",
    keyPoint:
      "Cuerpo lúteo = progesterona + estrógenos; la hCG del embrión lo rescata de involucionar.",
  },
  "rep-q5": {
    simple:
      "Un disparo de LH a mitad del ciclo es la señal que rompe el folículo y suelta el óvulo.",
    why: "El eje se explica por retroalimentación: los estrógenos altos dejan de frenar y pasan a estimular, generando el pico que ovula.",
    trap: "La FSH manda al inicio (hacer crecer el folículo); la ovulación la dispara la LH, no la FSH.",
    mechanism:
      "El folículo maduro secreta estrógenos crecientes; por encima de un umbral sostenido cambian de retroalimentación negativa a positiva sobre hipotálamo e hipófisis: aumentan GnRH y se libera el pico de LH. La LH reanuda la meiosis I del ovocito, luteiniza la granulosa y activa enzimas proteolíticas que rompen la pared folicular: la ovulación ocurre unas 24–36 horas después del inicio del pico.",
    whyNot:
      "La FSH inicial recluta y hace crecer el folículo, pero no rompe su pared. La caída de progesterona ocurre al final del ciclo, tras la involución lútea. La hCG solo existe con trofoblasto implantado: aparece después de la fecundación, no la causa.",
    keyPoint:
      "Estrógenos altos → retroalimentación positiva → pico de LH → ovulación en 24–36 h.",
  },
  "rep-q6": {
    simple:
      "Las pastillas combinadas engañan al cerebro haciéndole creer que ya hay suficiente hormona: nunca da la señal de ovular.",
    why: "Entender el eje GnRH-LH explica por qué los combinados impiden la ovulación sin dañar los ovarios.",
    trap: "No destruyen folículos: los folículos siguen formándose ciclo a ciclo; solo se bloquea la señal que los haría ovular.",
    mechanism:
      "El estrógeno y el progestágeno exógenos ejercen retroalimentación negativa continua sobre el hipotálamo (GnRH) y la hipófisis (FSH/LH). Sin el pico de LH no hay ruptura folicular ni ovulación. Como efectos secundarios útiles, el progestágeno espesa el moco cervical y adelgaza el endometrio.",
    whyNot:
      "No bloquean receptores ováricos de progesterona: actúan arriba, en hipotálamo e hipófisis. No destruyen folículos primordiales (el efecto es reversible al suspender). Aumentar la GnRH produciría lo contrario: más FSH y LH, no menos.",
    keyPoint:
      "Combinados = freno arriba (GnRH/LH): sin pico de LH no hay ovulación.",
  },
  "rep-q7": {
    mechanism:
      "La próstata tiene zonas glandulares: la transicional rodea la uretra proximal y la periférica forma la cara posterior palpable al tacto rectal. La hiperplasia benigna crece desde la transicional y periuretral (nódulos que comprimen la uretra: chorro débil, nicturia), mientras el carcinoma suele originarse en la periférica, lejos de la uretra al inicio.",
    whyNot:
      "La periférica es el sitio más frecuente del cáncer y el que se palpa al tacto, no el de la hiperplasia. La central rodea a los conductos eyaculadores y rara vez enferma. El estroma fibromuscular anterior no es glandular: ahí no nace la hiperplasia.",
    keyPoint:
      "Hiperplasia = transicional (aprieta la uretra); cáncer = periférica (palpable y silenciosa).",
  },
  "rep-q8": {
    mechanism:
      "La arteria uterina nace de la división anterior de la ilíaca interna, cruza medial en el ligamento ancho y el cardinal, y pasa por arriba del uréter a 1–2 cm del cuello uterino («agua bajo el puente»: el uréter es el agua). Se anastomosa con la arteria ovárica, que nace directamente de la aorta abdominal.",
    whyNot:
      "La ilíaca externa irriga el miembro inferior, no las vísceras pélvicas. De la aorta abdominal nace la ovárica, no la uterina. La pudenda interna irriga el periné y los genitales externos.",
    keyPoint:
      "Uterina ← ilíaca interna; ovárica ← aorta. «Agua bajo el puente» protege al uréter.",
  },
  "rep-q9": {
    mechanism:
      "Luz estrecha y estrellada por pliegues longitudinales; epitelio seudoestratificado cilíndrico con estereocilios (reabsorbe fluido); muscular propia muy gruesa en tres capas (longitudinal interna, circular media, longitudinal externa). Su contracción peristáltica coordinada por el simpático expulsa el semen durante la eyaculación.",
    whyNot:
      "Los pliegues arboriformes con epitelio simple pertenecen a la vesícula seminal, no al deferente. El plano estratificado queratinizado es de piel o vagina. Cartílago hialino y células caliciformes son propios de la vía aérea.",
    keyPoint:
      "Deferente = tubo de músculo liso en tres capas: transporta por peristalsis rápida en la eyaculación.",
  },
  "rep-q10": {
    mechanism:
      "Es una masa multinucleada sin membranas entre sus células, en contacto directo con la sangre de los espacios intervellosos. Secreta hCG (rescata el cuerpo lúteo), progesterona y estrógenos (con precursores fetales) y lactógeno placentario (modifica el metabolismo materno). El citotrofoblasto mitótico subyacente la nutre por fusión y disminuye hacia el final del embarazo.",
    whyNot:
      "El citotrofoblasto es la capa progenitora interna, no la que toca la sangre materna. El mesodermo extraembrionario forma los vasos del cordón umbilical. La decidua basal es endometrio materno transformado, no trofoblasto.",
    keyPoint:
      "Sincitio = fábrica hormonal bañada en sangre materna; citotrofoblasto = su taller de células.",
  },
  "rep-q11": {
    mechanism:
      "La FSH se une a receptores en las células de Sertoli: estimula la espermatogénesis, la síntesis de la proteína transportadora de andrógenos y la secreción de inhibina, que por retroalimentación selectiva frena la FSH hipofisaria. La maduración final en el epidídimo depende de la testosterona local alta y del ambiente luminal, no de la FSH directamente.",
    whyNot:
      "Las células de Leydig responden a la LH, no a la FSH. La maduración en el epidídimo no requiere FSH directa. La contracción del deferente en la eyaculación es simpática (alfa-adrenérgica), no hormonal hipofisaria.",
    keyPoint:
      "FSH → Sertoli; LH → Leydig. La inhibina de Sertoli frena solo a la FSH.",
  },
  "rep-q12": {
    mechanism:
      "Los estrógenos de la fase folicular proliferan el endometrio. Tras la ovulación, la progesterona lútea lo convierte en secretor: glándulas tortuosas y saculadas ricas en glucógeno, estroma edematoso, arterias espirales desarrolladas y aumento de 0.3–0.5 °C en la temperatura basal. Si no hay implantación, el cuerpo lúteo cae y la capa funcional se desprende (menstruación).",
    whyNot:
      "La FSH actúa al inicio del ciclo sobre el folículo ovárico, no sobre el endometrio. La hCG mantiene al cuerpo lúteo, pero no transforma las glándulas. La inhibina solo regula la FSH en la hipófisis.",
    keyPoint:
      "Estrógenos proliferan; progesterona convierte el endometrio en secretor listo para implantar.",
  },
  "rep-q13": {
    mechanism:
      "El gen SRY del cromosoma Y dirige la formación del testículo; sus células de Sertoli secretan hormona antimülleriana (miembro de la familia TGF-beta) que induce la regresión de los conductos paramesonéfricos (de Müller: trompas, útero y vagina superior). En paralelo, la testosterona de Leydig rescata los conductos mesonéfricos (de Wolf) y la dihidrotestosterona, derivada de ella por 5-alfa-reductasa, masculiniza genitales externos y próstata.",
    whyNot:
      "La testosterona conserva los conductos de Wolf; no hace regresar los de Müller. La DHT actúa sobre genitales externos y próstata. El estradiol es un estrógeno (ovárico/placentario) sin ese papel en la diferenciación sexual masculina.",
    keyPoint:
      "AMH borra los conductos de Müller; testosterona salva los de Wolf; DHT masculiniza por fuera.",
  },
  "rep-q14": {
    mechanism:
      "Es la rotación del cordón espermático (típica del adolescente con fijación testicular laxa): primero se ocluye el drenaje venoso (edema y dolor) y luego la irrigación arterial, con isquemia progresiva. La viabilidad es alta si se destuerce en menos de 6 horas; por eso la exploración quirúrgica es a la vez diagnóstico y tratamiento, con orquidopexia bilateral por el riesgo de torsión del lado sano.",
    whyNot:
      "Los antibióticos tratan la epididimitis (dolor gradual, fiebre, disuria y reflejo cremastérico conservado): aquí el inicio súbito y el reflejo ausente mandan a quirófano. La ecografía no debe retrasar la cirugía ante sospecha alta. Esperar 24 horas equivale a perder el testículo.",
    keyPoint:
      "Dolor escrotal súbito + reflejo cremastérico ausente = torsión: quirófano ya, ideal antes de 6 h.",
  },
  "rep-q15": {
    mechanism:
      "Una placentación anómala temprana deja una placenta isquémica que libera factores antiangiogénicos (sFlt-1): disfunción endotelial sistémica materna con hipertensión de 140/90 mmHg o más después de la semana 20, más proteinuria o daño de órgano (cefalea, alteraciones visuales, dolor en hipocondrio derecho, enzimas hepáticas o creatinina elevadas). La placenta es el motor de la enfermedad: el nacimiento es el tratamiento definitivo y la vía se decide por edad gestacional y gravedad.",
    whyNot:
      "El ectópico es del primer trimestre, con beta-hCG positiva y masa anexial, no a las 34 semanas. La hipertensión gestacional no trae proteinuria ni datos de gravedad. Una infección urinaria no explica presión de 162/104 con cefalea y visión borrosa a esta edad gestacional.",
    keyPoint:
      "20+ semanas + hipertensión + proteinuria o daño de órgano = preeclampsia; la cura es terminar el embarazo.",
  },
  "rep-q16": {
    mechanism:
      "Es una red venosa que drena el testículo y asciende en el cordón espermático rodeando en espiral a la arteria testicular. Por intercambio de calor a contracorriente enfría la sangre arterial 2–3 °C antes de que llegue al testículo, temperatura imprescindible para la espermatogénesis. Su dilatación (varicocele) eleva la temperatura escrotal y se asocia con infertilidad.",
    whyNot:
      "Transportar espermatozoides es tarea del conducto deferente. El líquido alcalino que neutraliza la vagina lo secretan la próstata y las vesículas seminales. La túnica vaginal deriva del proceso vaginal del peritoneo, no del plexo venoso.",
    keyPoint:
      "Pampiniforme = radiador testicular a contracorriente: 2–3 °C más frío para producir espermatozoides.",
  },
};
