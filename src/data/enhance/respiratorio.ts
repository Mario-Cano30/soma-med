import type { QuestionBoost } from "../question-enhance";

export const BOOST: Record<string, QuestionBoost> = {
  "res-q1": {
    simple:
      "El cuerpo extraño cae casi siempre al pulmón derecho porque su bronquio es más ancho, corto y sigue derecho.",
    why: "La tráquea continúa casi en línea recta hacia el bronquio derecho: lo que cae, cae ahí.",
    trap: "El izquierdo es más angulado y estrecho: su ángulo lo protege, no lo pone en riesgo.",
    mechanism:
      "El bronquio principal derecho es más ancho, corto y vertical (continúa la tráquea, unos 25° de la línea media) que el izquierdo (unos 45°). Por gravedad y menor angulación, los cuerpos extraños, el vómito y las secreciones aspiradas llegan preferentemente al pulmón derecho, en especial al lóbulo inferior.",
    whyNot:
      "El izquierdo no es el de mayor riesgo: es más estrecho, largo y angulado, y ese ángulo agudo protege. Decir que el derecho es «más estrecho» invierte el dato clave. Y el izquierdo no es más corto: es más largo que el derecho.",
    keyPoint: "Derecho = más ancho, corto y vertical: por ahí se aspira todo.",
  },
  "res-q2": {
    simple:
      "El surfactante lo fabrican los neumocitos tipo II, las células cúbicas guardianas del alvéolo.",
    why: "Sin surfactante los alvéolos se colapsan al exhalar; por eso el tipo II es esencial aunque cubre poquísima superficie.",
    trap: "El tipo I cubre el 95% pero solo intercambia gases; no fabrica surfactante.",
    mechanism:
      "Los neumocitos tipo II (cúbicos, con cuerpos laminares en su citoplasma) secretan surfactante (dipalmitoilfosfatidilcolina más proteínas SP-A/B/C/D) que reduce la tensión superficial según la ley de Laplace (P = 2T/r), estabiliza alvéolos de distinto radio y facilita la distensión. Además son las progenitoras que reponen a los neumocitos tipo I tras una lesión.",
    whyNot:
      "Los neumocitos tipo I son láminas planas que cubren el 95% de la superficie dedicadas al intercambio: no sintetizan surfactante. Los macrófagos alveolares patrullan limpiando, no lo producen. Las células caliciformes son de la vía aérea conductora, no del alvéolo.",
    keyPoint:
      "Tipo II fabrica surfactante y repone al tipo I; el tipo I solo intercambia.",
  },
  "res-q3": {
    simple:
      "La sangre lleva el CO2 sobre todo disuelto en forma de bicarbonato, no como gas.",
    why: "Convertirlo en bicarbonato permite transportar mucho CO2 sin acidificar en exceso la sangre.",
    trap: "Solo ~7% viaja disuelto y ~23% unido a la hemoglobina como carbaminohemoglobina; el ~70% es bicarbonato.",
    mechanism:
      "En el eritrocito, la anhidrasa carbónica convierte CO2 + H2O en ácido carbónico, que se disocia a H+ + HCO3-; el bicarbonato sale al plasma a cambio de cloruro (desplazamiento del cloruro) y los H+ quedan tamponados por la hemoglobina. En el pulmón el proceso se invierte (efecto Haldane) y el CO2 se exhala.",
    whyNot:
      "El gas disuelto es solo alrededor del 7% del total. Unido a la hemoglobina como carbaminohemoglobina viaja cerca del 23%. El ácido carbónico libre es un intermediario intracelular transitorio, no la forma de transporte plasmático.",
    keyPoint:
      "El CO2 viaja ~70% como bicarbonato gracias a la anhidrasa carbónica eritrocitaria.",
  },
  "res-q4": {
    simple:
      "El pulmón izquierdo es más chico: tiene dos lóbulos y una muesca para el corazón.",
    why: "El corazón ocupa el lado izquierdo del tórax y deja su huella (escotadura cardíaca con língula) en el borde anterior del pulmón izquierdo.",
    trap: "El de tres lóbulos y dos fisuras es el derecho. No los inviertas.",
    mechanism:
      "El pulmón izquierdo tiene lóbulos superior e inferior separados por la fisura oblicua, y su borde anterior presenta la escotadura cardíaca con la língula inferior, que abraza al corazón. El derecho, mayor, tiene tres lóbulos (superior, medio e inferior) y dos fisuras (oblicua y horizontal).",
    whyNot:
      "Tres lóbulos y dos fisuras describen al pulmón derecho. Un pulmón sin lóbulos ni fisuras no existe en la anatomía normal. Y ningún pulmón humano tiene tres fisuras.",
    keyPoint:
      "Izquierdo: 2 lóbulos + escotadura cardíaca. Derecho: 3 lóbulos + 2 fisuras.",
  },
  "res-q5": {
    simple:
      "La tráquea y los bronquios usan un epitelio alto con pelitos (cilios) y células de moco: la escalera mucociliar.",
    why: "El moco atrapa polvo y gérmenes, y los cilios lo barren hacia la faringe para escupirlo o tragarlo.",
    trap: "El escamoso simple es alveolar (para difundir) y el queratinizado es de la piel (para resistir el roce).",
    mechanism:
      "Es un epitelio seudoestratificado cilíndrico ciliado con células caliciformes (que secretan moco) y basales progenitoras, sobre la lámina propia. Los cilios (axonema 9+2) baten en fase hacia arriba empujando la capa de moco: la limpieza mucociliar es continua en toda la vía aérea conductora.",
    whyNot:
      "El escamoso simple está en alvéolos y endotelios, sin cilios ni moco. El cúbico simple con microvellosidades recubre conductos glandulares y túbulos, no la tráquea. El estratificado escamoso queratinizado pertenece a la epidermis.",
    keyPoint:
      "Tráquea y bronquios = seudoestratificado ciliado con caliciformes: escalera mucociliar.",
  },
  "res-q6": {
    simple:
      "El centro respiratorio obedece sobre todo al CO2: si sube, respira más fuerte.",
    why: "El CO2 cruza al líquido cefalorraquídeo y genera H+ ahí; ese H+ es la señal que realmente dispara al centro bulbar.",
    trap: "La hipoxia manda desde los cuerpos carotídeos, pero en condiciones normales pesa mucho menos que el CO2/H+.",
    mechanism:
      "Los quimiorreceptores centrales (bulbo, área ventral) detectan los H+ del líquido cefalorraquídeo; el CO2 difunde a través de la barrera hematoencefálica y al hidratarse genera H+, que estimula el centro respiratorio y aumenta la ventilación alveolar. La respuesta a la PaCO2 es lineal y potente (2–5 L/min por cada mmHg); la hipoxia periférica solo domina cuando la PaO2 cae por debajo de unos 60 mmHg.",
    whyNot:
      "La hipoxia arterial actúa en los cuerpos carotídeos y aórticos y en condiciones normales es un estímulo menor y tardío. La distensión pulmonar (reflejo de Hering-Breuer) modula el ritmo, pero no es el estímulo químico principal. El descenso de temperatura frena los centros: no es el regulador habitual.",
    keyPoint:
      "Manda el CO2/H+ central; la hipoxia periférica solo manda cuando es grave.",
  },
  "res-q7": {
    mechanism:
      "El nervio frénico nace de C3, C4 y C5 («C3, 4, 5 mantienen vivo al diafragma»), desciende sobre el pericardio y entra al diafragma por su cara abdominal irradiándose en abanico. Es el motor del diafragma y lleva fibras sensitivas del pericardio, la pleura mediastínica y el peritoneo subdiafragmático: su irritación explica el dolor referido al hombro (territorio C3–C5). Los intercostales inervan la pared torácica.",
    whyNot:
      "El vago (X) no forma el frénico ni mueve el diafragma: da sensibilidad visceral y parasimpático. Los intercostales (T7–T12) mueven las costillas y la pared, no el diafragma. El torácico largo inerva el serrato anterior (si se lesiona, escápula alada).",
    keyPoint:
      "Frénico C3–C5 = diafragma: «C3, 4, 5 mantienen vivo al diafragma».",
  },
  "res-q8": {
    mechanism:
      "La pleura parietal tiene cuatro porciones según la pared que tapiza: costal (cara interna de la parrilla costal), mediastínica (mediastino y pericardio), diafragmática (cara superior del diafragma) y cervical o cúpula (sobre la clavícula). La diafragmática forma con la costal el receso costodiafragmático, el punto más bajo donde primero se acumula el líquido pleural en bipedestación.",
    whyNot:
      "La costal tapiza la cara interna de las costillas. La mediastínica mira al mediastino. La cervical (cúpula) asciende por encima de la clavícula: una punción supraclavicular puede lesionarla y causar neumotórax. La que está sobre el diafragma es la diafragmática.",
    keyPoint:
      "Cuatro pleuras parietales: costal, mediastínica, diafragmática y cúpula cervical.",
  },
  "res-q9": {
    mechanism:
      "Las células de Club (antes de Clara) son cúbicas no ciliadas con cúpula apical y gránulos secretorios: producen proteínas surfactantes y antimicrobianas (como la CC16), detoxifican xenobióticos inhalados mediante citocromo P450 y proliferan como progenitoras para regenerar el epitelio bronquiolar. Es el equivalente bronquiolar del neumocito tipo II alveolar; su daño crónico por humo participa en la EPOC y la bronquiolitis.",
    whyNot:
      "Los neumocitos tipo II cumplen una función equivalente, pero en el ALVÉOLO, no en el bronquiolo. Las caliciformes secretan moco en tráquea y bronquios y desaparecen en los bronquiolos. Las ciliadas barren el moco: no secretan surfactante ni detoxifican como las de Club.",
    keyPoint:
      "Club en el bronquiolo = tipo II en el alvéolo: surfactante, detox P450 y célula madre.",
  },
  "res-q10": {
    mechanism:
      "El mesotelio es un epitelio escamoso simple de origen mesodérmico que tapiza las cavidades serosas (pleura, peritoneo y pericardio) y secreta el líquido lubricante seroso. El mesotelioma maligno nace de estas células y se asocia clásicamente a la exposición al asbesto; se distingue del endotelio por localización y por marcadores (calretinina y WT1 positivos).",
    whyNot:
      "El endotelio tapiza el interior de vasos y corazón: se ve parecido, pero su territorio es vascular. El seudoestratificado es el epitelio respiratorio. El urotelio recubre la vía urinaria (vejiga, uréteres), no las cavidades serosas.",
    keyPoint:
      "Mesotelio = capa serosa (pleura, peritoneo, pericardio); endotelio = capa vascular.",
  },
  "res-q11": {
    mechanism:
      "Por definición, la capacidad pulmonar total es la suma de la capacidad vital y el volumen residual (TLC = VC + VR). Aquí: VR = 6.0 − 4.5 = 1.5 L. El VR es el aire que queda tras una espiración forzada máxima y no se mide con espirometría simple (se requiere pletismografía corporal o dilución de gases), porque la espirometría no registra el aire que nunca sale.",
    whyNot:
      "0.5 L y 1.0 L no salen de ninguna resta válida entre los datos dados. 2.5 L sumaría de más. Y no confundir: la capacidad residual funcional (VR más volumen de reserva espiratorio) es mayor que el volumen residual aislado.",
    keyPoint:
      "TLC = CV + VR → VR = 6 − 4.5 = 1.5 L. La espirometría no mide el VR.",
  },
  "res-q12": {
    mechanism:
      "La curva de disociación (sigmoidea) se desplaza a la derecha cuando disminuye la afinidad de la hemoglobina por el oxígeno: suben H+ (efecto Bohr: el H+ estabiliza la forma T desoxigenada), CO2, temperatura y 2,3-difosfoglicerato. En el tejido activo (calor, CO2 y ácido) la hemoglobina suelta el O2 justo donde se necesita; en el pulmón (frío, menos CO2, pH más alto) la curva va a la izquierda y lo carga.",
    whyNot:
      "Descender la PCO2, aumentar el pH (alcalosis) y descender la temperatura desplazan la curva a la IZQUIERDA: retienen el oxígeno en la hemoglobina, justo lo contrario de liberar en tejidos. Son los tres factores invertidos respecto a la opción correcta.",
    keyPoint:
      "Derecha = suelta O2 (H+, CO2, calor y 2,3-BPG altos). Izquierda = lo retiene.",
  },
  "res-q13": {
    mechanism:
      "En términos de ventilación-perfusión: el espacio muerto fisiológico es la suma del espacio muerto anatómico (vías de conducción, unos 150 mL, sin intercambio) más el alveolar (alvéolos ventilados pero no perfundidos, como los que deja un tromboembolismo pulmonar). El cortocircuito (shunt) es lo inverso: perfusión sin ventilación, con relación V/Q de cero.",
    whyNot:
      "El cortocircuito fisiológico es perfusión sin ventilación, lo contrario. Una relación V/Q de 0.8 es el valor NORMAL de un pulmón sano, ni espacio muerto ni shunt. El efecto Haldane describe cómo la desoxigenación de la hemoglobina favorece el transporte de CO2, no una región pulmonar.",
    keyPoint:
      "Ventilado sin perfundir = espacio muerto. Perfundido sin ventilar = cortocircuito.",
  },
  "res-q14": {
    mechanism:
      "En el posoperatorio de una cirugía ortopédica mayor (estasis venosa e inmovilización), un trombo venoso emboliza a la arteria pulmonar: crea alvéolos ventilados sin perfusión (espacio muerto aumentado) y zonas de cortocircuito, con hipoxemia y gradiente alvéolo-arterial elevado. La hiperventilación compensadora baja la PaCO2 (30 mmHg) y hay taquicardia. La tríada clásica es disnea súbita + dolor pleurítico + taquicardia, y la radiografía de tórax puede ser normal.",
    whyNot:
      "La neumonía daría fiebre, tos productiva e infiltrado lobar. La crisis asmática daría sibilancias e hiperinsuflación, no este contexto posquirúrgico sin sibilancias. El neumotórax espontáneo daría ausencia unilateral de ruidos respiratorios con hiperresonancia; la gasometría con hipocapnia típica orienta a tromboembolismo.",
    keyPoint:
      "Posquirúrgico + disnea súbita + hipoxemia con hipocapnia = tromboembolismo pulmonar.",
  },
  "res-q15": {
    mechanism:
      "En la crisis asmática grave, el broncoespasmo extremo más el tapón de moco reducen tanto el flujo aéreo que ya no se genera sonido al auscultar: el tórax se vuelve «silencioso». La somnolencia (por hipercapnia) y la cianosis indican insuficiencia respiratoria inminente y riesgo de paro. La mejoría real cursa con menos trabajo respiratorio y mejor oxigenación, nunca con silencio auscultatorio. Exige manejo inmediato: broncodilatadores, esteroides, sulfato de magnesio y considerar ventilación.",
    whyNot:
      "La mejoría no cursa con silencio auscultatorio, somnolencia ni cianosis. El salbutamol nebulizado no produce este cuadro de gravedad. Y un neumotórax unilateral no explica la somnolencia ni la ausencia bilateral de ruidos en un asmático en crisis.",
    keyPoint:
      "Asmático grave que deja de oírse = peor, no mejor: el tórax silencioso es alarma de paro.",
  },
  "res-q16": {
    mechanism:
      "Los glomus de los cuerpos carotídeos (aferentes por el nervio glosofaríngeo, IX) y aórticos (por el vago, X) son quimiorreceptores arteriales cuyas células tipo I responden a la PaO2, la PaCO2 y el pH sanguíneo en segundos, llevando la señal al centro respiratorio bulbar. Su respuesta a la hipoxia es exponencial por debajo de unos 60 mmHg. Los quimiorreceptores centrales del bulbo responden en cambio al H+ del líquido cefalorraquídeo (generado desde el CO2 que sí cruza la barrera hematoencefálica), no a la hipoxemia directamente.",
    whyNot:
      "El bulbo raquídeo y la protuberancia albergan los centros y quimiorreceptores centrales de CO2/H+, no los sensores rápidos de oxígeno. La pared alveolar tiene receptores de estiramiento (Hering-Breuer), no quimiorreceptores de PaO2. El seno venoso y la aurícula derecha detectan volumen y presión (péptidos natriuréticos), no gases arteriales.",
    keyPoint:
      "Cuerpos carotídeo y aórtico (IX/X) = oxígeno rápido. Bulbo central = CO2/H+ del LCR.",
  },
  "h-q12_1": {
    mechanism:
      "En la lámina propia de la mucosa olfatoria hay glándulas tubuloalveolares serosas (de Bowman) que drenan a la superficie y bañan el epitelio con un líquido acuoso: disuelve las moléculas odoríferas para que lleguen a los cilios olfatorios y las lava entre un olor y el siguiente (adaptación olfatoria). La secreción serosa y acuosa es ideal para moléculas volátiles, a diferencia del moco mucoso espeso.",
    whyNot:
      "No son mucosas unicelulares (eso serían las caliciformes, ausentes en la olfatoria) ni producen surfactante (eso es alveolar). No son endocrinas ni secretan adrenalina. Y no son sebáceas del vestíbulo nasal: están en el techo olfatorio, en la lámina propia. Ojo con el nombre: Bowman nasales no son la cápsula renal ni la membrana corneal de Bowman.",
    keyPoint:
      "Bowman nasal = serosa que disuelve y lava los olores (no es Bowman renal ni corneal).",
  },
  "h-q12_2": {
    mechanism:
      "Las cuerdas vocales verdaderas (pliegues vocales) vibran cientos de veces por segundo y chocan entre sí al fonar: necesitan un epitelio plano estratificado no queratinizado, resistente a la fricción, sobre una lámina propia elástica que permite la vibración de la mucosa. El resto de la laringe sí está tapizado por epitelio respiratorio ciliado.",
    whyNot:
      "El cilíndrico simple no resistiría la fricción continua de la fonación. El de transición está hecho para distenderse en la vía urinaria. El olfatorio es sensorial y está en el techo nasal. La trampa es asumir que toda la laringe es respiratoria: las cuerdas verdaderas son la excepción.",
    keyPoint:
      "Cuerda verdadera = plano estratificado anti-fricción; el resto de la laringe = respiratorio.",
  },
  "h-q12_3": {
    mechanism:
      "La pared traqueal tiene 4 capas: mucosa (epitelio respiratorio y lámina propia), submucosa (glándulas seromucosas y tejido linfoide BALT), capa cartilaginosa (10–12 anillos en C de cartílago hialino, incompletos atrás) y adventicia. Los anillos en C mantienen abierta la luz ante la presión negativa inspiratoria, mientras la abertura posterior, con músculo traqueal liso, permite que el esófago se expanda al pasar un bolo alimenticio.",
    whyNot:
      "No son 3–4 anillos completos ni solo dos capas con serosa: son 10–12 anillos en C y 4 capas. No hay placas óseas irregulares ni músculo estriado. Y no carece de cartílago ni tiene urotelio: eso describiría a la vía urinaria.",
    keyPoint:
      "Tráquea: 10–12 anillos en C y 4 capas (mucosa, submucosa, cartilaginosa, adventicia).",
  },
  "h-q12_4": {
    mechanism:
      "El epitelio respiratorio se reparte en tercios aproximados: caliciformes (unas 30%, secretan moco), cilíndricas ciliadas (unas 30%, barren el moco hacia la faringe) y basales (unas 30%, células madre que reponen a las demás). El resto lo completan células en cepillo y células neuroendocrinas (DNES). La renovación continua mantiene la escalera mucociliar frente a polvos y patógenos inhalados.",
    whyNot:
      "Las células en cepillo, serosas y DNES son poblaciones minoritarias, no el 90%. Los neumocitos I y II son alveolares, no del epitelio respiratorio de conducción. Las de Club aparecen en bronquiolos, no forman el grueso traqueal, y las caliciformes no son las células madre: lo son las basales.",
    keyPoint:
      "30-30-30 respiratorio: caliciforme, ciliada y basal (la célula madre).",
  },
  "h-q12_5": {
    mechanism:
      "Las células neuroendocrinas difusas (DNES o de Kulchitsky) representan el 3–4% del epitelio respiratorio: tienen procesos que contactan la luz, almacenan compuestos en gránulos citoplasmáticos basales (serotonina y péptidos) y vigilan los niveles de O2 y CO2, regulando el tono bronquial y vascular local. Clínicamente importan porque de este linaje derivan los tumores neuroendocrinos pulmonares (carcinoide y de células pequeñas).",
    whyNot:
      "Las células en cepillo son sensoriales de contacto, sin la función endocrina basal típica. Las serosas son células glandulares submucosas. Las caliciformes secretan moco hacia la luz: ninguna vigila gases ni libera mensajeros desde su base como las DNES.",
    keyPoint:
      "DNES/Kulchitsky (3–4%): el sensor químico neuroendocrino de la vía aérea.",
  },
  "h-q12_6": {
    mechanism:
      "Al bajar de bronquio a bronquiolo (≤1 mm) desaparecen las placas cartilaginosas y las glándulas submucosas, porque la pared se vuelve flexible para regular el diámetro y el flujo de aire. El epitelio se simplifica y predomina la célula cúbica de Club (de Clara), con cúpula apical, que secreta proteínas protectoras y antimicrobianas y actúa como progenitora. El músculo liso proporcionalmente aumenta: por eso el bronquiolo es el sitio del broncoespasmo asmático.",
    whyNot:
      "El músculo liso no desaparece: al contrario, aumenta en proporción. El epitelio no desaparece: cambia su composición. No hay placas de Peyer (son linfoides intestinales) ni condrocitos en la pared bronquiolar. Y los neumocitos tipo I son alveolares, no bronquiolares.",
    keyPoint:
      "Bronquiolo = sin cartílago ni glándulas, con células de Club en cúpula.",
  },
  "h-q12_7": {
    mechanism:
      "Los neumocitos tipo I son células planas que cubren alrededor del 95% de la superficie alveolar, con un citoplasma finísimo ideal para difundir O2 y CO2 a través de la barrera hematogaseosa (0.2–0.5 µm), pero no se dividen. Los neumocitos tipo II, cúbicos, cubren solo el 5% de la superficie (aunque son más numerosos en conteo celular): secretan surfactante desde sus cuerpos laminares y, tras una lesión, proliferan y se diferencian a tipo I para reparar el alvéolo.",
    whyNot:
      "Invertir los porcentajes es la trampa clásica: el 95% que cubre es el tipo I; el tipo II es la minoría superficial. El intercambio gaseoso es función del tipo I, no del tipo II. Ninguno fagocita partículas de carbón (eso es del macrófago alveolar) y los poros de Kohn son comunicaciones entre alvéolos, no estructuras del neumocito tipo II.",
    keyPoint:
      "Tipo I = 95% de superficie, solo intercambio. Tipo II = surfactante y progenitor (5%).",
  },
  "h-q12_8": {
    mechanism:
      "Los poros interalveolares (de Kohn) son orificios en los tabiques alveolares que comunican alvéolos contiguos: igualan las presiones regionales de gases, permiten ventilación colateral cuando un bronquiolo pequeño se obstruye (el aire llega al alvéolo por el vecino) y dejan pasar macrófagos alveolares entre espacios aéreos. Su función es estabilizar la aireación de todo el parénquima.",
    whyNot:
      "Los espacios de Disse son perisinusoidales hepáticos. Los senos de Rokitansky-Aschoff son divertículos de la pared vesicular. Las incisuras de Schmidt-Lanterman son defectos de la vaina de mielina de las células de Schwann. Ninguno de los tres comunica alvéolos entre sí.",
    keyPoint:
      "Poros de Kohn = ventanitas entre alvéolos que igualan presión y ventilación colateral.",
  },
  "h-q12_9": {
    mechanism:
      "La regla diagnóstica al microscopio es buscar cartílago hialino y glándulas submucosas. Si están presentes, es bronquio: se ven placas basófilas de cartílago hialino y glándulas en la pared, con luz redondeada. Si desaparecen y queda una pared plegada con luz en estrella rodeada por músculo liso circular prominente, es bronquiolo. El epitelio ciliado aparece en ambos (en los bronquiolos mayores también), así que no discrimina.",
    whyNot:
      "El bronquiolo no tiene anillos completos de cartílago ni placas de Peyer (esas son linfoides intestinales). El bronquio sí tiene músculo liso además del cartílago: no es «solo epitelio plano simple». Y no hay igual cantidad de cartílago en ambos: el bronquiolo carece de él por definición.",
    keyPoint:
      "¿Hay cartílago y glándulas? Bronquio. ¿Sin ellos y luz en estrella? Bronquiolo.",
  },
  "h-q12_10": {
    mechanism:
      "El epitelio olfatorio es seudoestratificado y más grueso que el respiratorio común, con tres protagonistas: células sustentaculares de sostén, neuronas bipolares olfatorias (las receptoras, cuyos axones forman el nervio olfatorio) y células basales progenitoras. Carece de células caliciformes para no cubrir los cilios olfatorios con moco espeso. Debajo, en la lámina propia, están las glándulas serosas de Bowman que bañan la superficie. El epitelio respiratorio común sí tiene caliciformes y cilios que barren moco.",
    whyNot:
      "Las abundantes caliciformes y el cartílago hialino intraepitelial son del epitelio respiratorio común y de los bronquios, no de la mucosa olfatoria. El plano estratificado queratinizado es epidérmico. Y los neumocitos con poros de Kohn son alveolares, no nasales.",
    keyPoint:
      "Olfatoria = sin caliciformes, con neuronas bipolares y glándulas de Bowman abajo.",
  },
  "h-q12_11": {
    mechanism:
      "Para que el O2 y el CO2 difundan en fracciones de segundo, la barrera hematogaseosa mide apenas ~0.5 µm y la forman tres capas fusionadas: el citoplasma del neumocito tipo I, la lámina basal común (la del epitelio y la del endotelio fusionadas en un solo plano) y el endotelio capilar continuo, más la película de surfactante del lado aéreo. Dentro de la luz alveolar patrullan los macrófagos alveolares («células del polvo»), que fagocitan partículas inhaladas y bacterias.",
    whyNot:
      "El neumocito tipo II no forma la barrera (secreta surfactante y repara). No hay músculo liso ni cartílago hialino en el tabique alveolar. Las caliciformes y las de Club pertenecen a la vía conductora. Las células de Kupffer son hepáticas, los neutrófilos llegan en la inflamación aguda y los osteoclastos remodelan hueso: ninguno limpia el alvéolo sano.",
    keyPoint:
      "Barrera = tipo I + basal fusionada + endotelio (~0.5 µm). Limpia el macrófago alveolar.",
  },
  "h-q12_12": {
    mechanism:
      "En los bronquiolos terminales desaparecen las células caliciformes (no deben tapar con moco los conductos finos) y predominan las células club (de Clara), que secretan proteínas protectoras (CC16) y agentes tensioactivos. Ya en el alvéolo, el neumocito tipo II secreta surfactante (dipalmitoilfosfatidilcolina más proteínas SP) que reduce la tensión superficial y, según la ley de Laplace (P = 2T/r), impide que los alvéolos pequeños colapsen vaciándose en los grandes.",
    whyNot:
      "La célula de Paneth es intestinal (secreta defensinas en las criptas). El neumocito tipo I no protege bronquiolos ni secreta surfactante. La célula en cepillo es un sensor menor. Y el surfactante no es moco ácido ni colágeno que rigidiza: es un fosfolípido tensioactivo que ablanda la tensión superficial.",
    keyPoint:
      "Club protege el bronquiolo; el surfactante (DPPC) evita el colapso alveolar por Laplace.",
  },
  "h-q12_13": {
    mechanism:
      "Los cuerpos laminares del neumocito tipo II almacenan y secretan el surfactante (dipalmitoilfosfatidilcolina más proteínas SP-B y SP-C). Sin surfactante, la tensión superficial T aumenta y, por la ley de Laplace (P = 2T/r), los alvéolos pequeños requieren presiones enormes y colapsan al espirar: atelectasia difusa, pulmón poco distensible (trabajo respiratorio disparado) e hipoxemia. Es el mecanismo del síndrome de dificultad respiratoria neonatal del prematuro.",
    whyNot:
      "No hay cartílago hialino alveolar que se engrose: el alveolo no tiene cartílago. El problema es déficit, no exceso, de surfactante. Y los neumocitos tipo I no se transforman en caliciformes: son epitelios de territorios distintos (alvéolo frente a vía conductora).",
    keyPoint:
      "Sin cuerpos laminares no hay surfactante: T alta → colapso alveolar por Laplace.",
  },
  "h-q12_14": {
    trap: "No es un fallo de las cuerdas vocales ni exceso de cartílago: es falta de «jabón» alveolar (surfactante) en un pulmón aún inmaduro.",
    mechanism:
      "Los neumocitos tipo II maduran tarde en la gestación (el surfactante pulmonar aumenta sobre todo hacia las semanas 34–36); el prematuro de menos de 32 semanas respira con tensión superficial alta. Por la ley de Laplace (P = 2T/r), los alvéolos pequeños colapsan hacia los grandes en cada espiración: atelectasia difusa, daño capilar-alveolar con membranas hialinas e hipoxemia. Se previene con corticoides antenatales y se trata con surfactante exógeno y soporte ventilatorio.",
    whyNot:
      "Las cuerdas vocales verdaderas ya están formadas y no explican la atelectasia difusa. No hay exceso de cartílago dentro de los alvéolos: el alveolo carece de cartílago. Y los neumocitos tipo I no bloquean la difusión de CO2: el problema es mecánico (colapso por tensión superficial), no una barrera de tipo I.",
    keyPoint:
      "Prematuro sin surfactante → tensión superficial alta → atelectasia (membrana hialina).",
  },
  "h-q12_15": {
    trap: "En el enfisema no hay «más cartílago»: hay menos pared alveolar. Si ves tabiques destruidos y espacios aéreos agrandados, es enfisema.",
    mechanism:
      "El exceso de elastasa (por humo de tabaco o por déficit de alfa-1 antitripsina, su inhibidor natural) digiere la elastina y los tabiques alveolares: se pierde el retroceso elástico, la superficie de intercambio y la tracción radial que mantiene abiertos los bronquiolos, que colapsan al espirar. Resultado fisiológico: obstrucción al flujo espiratorio (VEF1/FVC bajo), atrapamiento aéreo con hiperinsuflación y capacidad de difusión (DLCO) disminuida.",
    whyNot:
      "Los anillos traqueales no se calcifican en el enfisema: el daño está en el parénquima distal. Los neumocitos tipo II no proliferan llenando el espacio pleural. Y la barrera no se engrosa con cartílago: el tabique alveolar se destruye por completo.",
    keyPoint:
      "Enfisema = elastasa que destruye tabiques: sin retroceso elástico, el aire queda atrapado.",
  },
};
