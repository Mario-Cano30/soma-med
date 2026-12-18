import type { QuestionBoost } from "../question-enhance";

export const BOOST: Record<string, QuestionBoost> = {
  "car-q1": {
    mechanism:
      "La válvula mitral, con dos valvas, se abre en diástole y permite el paso de sangre oxigenada de la aurícula izquierda al ventrículo izquierdo; al cerrar impide el reflujo hacia la aurícula durante la sístole ventricular.",
    whyNot:
      "La válvula tricúspide separa la aurícula y el ventrículo derechos, no los izquierdos. Las válvulas aórtica y pulmonar son semilunares, se ubican en las salidas de los ventrículos y no entre la aurícula y el ventrículo izquierdos.",
    keyPoint:
      "Mitral = izquierda, dos valvas, entre aurícula y ventrículo izquierdos.",
    simple:
      "La mitral es la puerta entre la aurícula izquierda y el ventrículo izquierdo: deja pasar la sangre oxigenada y no deja que regrese.",
    why: "Ubicar cada válvula evita confundir soplos y lados: lo izquierdo maneja sangre oxigenada hacia el cuerpo.",
    trap: "La tricúspide suena parecida por ser auriculoventricular, pero está del lado derecho.",
  },
  "car-q2": {
    mechanism:
      "Los discos intercalares son zonas de unión especializadas entre cardiomiocitos consecutivos: desmosomas y uniones adherentes dan resistencia mecánica, y las uniones comunicantes permiten el paso rápido de iones y la contracción casi simultánea del sincicio funcional.",
    whyNot:
      "Los núcleos múltiples periféricos son típicos del músculo esquelético multinucleado, no una exclusividad cardíaca. El miocardio sí presenta estrías transversales como el esquelético, y posee abundantes mitocondrias porque es un tejido con alta demanda de ATP.",
    keyPoint:
      "Disco intercalar: unión comunicante que sincroniza miocitos cardíacos.",
    simple:
      "Los cardiomiocitos se conectan entre sí con puentes que pasan la señal eléctrica rapidísimo, por eso se contraen juntos.",
    why: "Esa sincronización eléctrica explica un latido coordinado y por qué una arritmia desorganiza la contracción.",
    trap: "Tener estrías y mitocondrias no lo hace esquelético: lo distintivo es el disco intercalar.",
  },
  "car-q3": {
    mechanism:
      "El nodo SA contiene células marcapasos con despolarización espontánea en fase 4 por corrientes de marcapasos y de calcio; su frecuencia intrínseca de 60 a 100 lpm supera la de los marcapasos de escape y por eso impone el ritmo sinusal.",
    whyNot:
      "El nodo AV dispara a 40-60 lpm y actúa como marcapasos de escape que permite el llenado auricular, pero no es el normal. El haz de His y las fibras de Purkinje tienen frecuencias intrínsecas menores, alrededor de 20-40 lpm, y solo toman el mando si falla el nodo SA.",
    keyPoint: "Nodo SA manda: 60-100 lpm y vence a los marcapasos de escape.",
    simple:
      "El nodo SA es el director de orquesta: late más rápido que los demás y por eso marca el ritmo normal.",
    why: "Si el SA falla, los marcapasos de escape sostienen un ritmo más lento y aparecen bloqueos o bradicardia.",
    trap: "El nodo AV no es el marcapasos normal: es el relevo de escape y el filtro que retrasa el impulso.",
  },
  "car-q4": {
    mechanism:
      "Tras la hematosis alveolar, la sangre oxigenada regresa por las venas pulmonares hacia la aurícula izquierda, completando la circulación pulmonar; es la excepción a la regla de que las venas llevan sangre desoxigenada.",
    whyNot:
      "La arteria pulmonar y el tronco pulmonar llevan sangre desoxigenada del ventrículo derecho hacia los pulmones para oxigenarse. La vena cava superior recoge sangre desoxigenada de cabeza, cuello y miembros superiores y la devuelve a la aurícula derecha.",
    keyPoint:
      "Vena pulmonar: excepción oxigenada, de pulmón a aurícula izquierda.",
    simple:
      "Casi todas las venas llevan sangre sin oxígeno, pero la vena pulmonar trae sangre ya oxigenada desde los pulmones.",
    why: "Recordarlo evita confundir la circulación pulmonar con la sistémica y entender de dónde sale la sangre que va al cuerpo.",
    trap: "No te guíes solo por el nombre: arteria pulmonar lleva desoxigenada y vena pulmonar lleva oxigenada.",
  },
  "car-q5": {
    mechanism:
      "Los sinusoides hepáticos son capilares discontinuos con endotelio fenestrado sin diafragma, poros amplios y lámina basal discontinua o ausente; esa arquitectura permite el libre intercambio de proteínas plasmáticas y lipoproteínas entre la sangre y los hepatocitos en el espacio de Disse.",
    whyNot:
      "Las uniones estrechas y la lámina basal continua describen capilares continuos, como los de músculo, piel y sistema nervioso. Los sinusoides sí tienen endotelio, aunque discontinuo, y no se definen por estar rodeados solo por pericitos contráctiles.",
    keyPoint:
      "Sinusoide hepático: discontinuo, deja pasar proteínas y células.",
    simple:
      "El sinusoide hepático es un capilar con muchos huecos: por ahí pasan proteínas grandes entre la sangre y el hígado.",
    why: "Esa porosidad permite fabricar y liberar proteínas plasmáticas y captar sustancias que llegan de la vena porta.",
    trap: "Sinusoide no es sin endotelio: tiene endotelio, pero con huecos grandes.",
  },
  "car-q6": {
    mechanism:
      "El gasto cardíaco es el volumen que expulsa cada ventrículo por minuto y resulta de multiplicar el volumen sistólico por la frecuencia cardíaca: 70 mL por 70 lpm equivalen a 4900 mL/min, es decir, unos 4.9 L/min en reposo.",
    whyNot:
      "0.5 y 1.4 L/min subestiman el producto de 70 mL por 70 latidos y quedan por debajo del gasto típico de reposo. 7.0 L/min resultaría de multiplicar 70 mL por 100 lpm, no por la frecuencia de 70 lpm del enunciado.",
    keyPoint: "Gasto = volumen sistólico × frecuencia: 70 × 70 ≈ 4.9 L/min.",
    simple:
      "Cada latido saca 70 mL y hay 70 latidos por minuto: multiplícalos y obtienes casi 5 litros por minuto.",
    why: "El gasto cardíaco de reposo, de aproximadamente 5 L/min, es la base para entender el ejercicio, el choque y la insuficiencia cardíaca.",
    trap: "No sumes volumen y frecuencia: se multiplican, y no olvides pasar de mL a litros.",
  },
  "car-q7": {
    mechanism:
      "La arteria descendente anterior nace de la coronaria izquierda, recorre el surco interventricular anterior y perfunde la cara anterior y el ápex del ventrículo izquierdo y los dos tercios anteriores del tabique; por ello su oclusión produce el infarto anterior, típico en V1-V4.",
    whyNot:
      "La arteria circunfleja, también rama de la coronaria izquierda, irriga la pared lateral, no la cara anterior ni el tabique anterior. La coronaria derecha irriga sobre todo la cara inferior, el ventrículo derecho y los nodos SA y AV en la mayoría de las personas, y la marginal izquierda es rama de la circunfleja que irriga el borde lateral.",
    keyPoint: "Descendente anterior: cara anterior, ápex y V1-V4 del ECG.",
  },
  "car-q8": {
    mechanism:
      "Del arco aórtico emergen tres ramas en orden: tronco braquiocefálico, arteria carótida común izquierda y arteria subclavia izquierda; el tronco braquiocefálico se bifurca después en carótida común derecha y subclavia derecha.",
    whyNot:
      "La arteria subclavia derecha no nace del arco, sino del tronco braquiocefálico. Las arterias coronarias nacen de los senos aórticos en la aorta ascendente, y la arteria pulmonar izquierda nace del tronco pulmonar, en la circulación pulmonar.",
    keyPoint:
      "Arco aórtico: braquiocefálico, carótida izquierda y subclavia izquierda.",
  },
  "car-q9": {
    mechanism:
      "Cada valva es un pliegue de endocardio recubierto por endotelio en ambas caras, con capa esponjosa rica en glucosaminoglucanos del lado auricular, núcleo central de tejido conjuntivo denso rico en colágeno y capa elástica del lado ventricular; es avascular y se ancla en el esqueleto fibroso cardíaco.",
    whyNot:
      "No contiene epitelio escamoso estratificado ni cartílago hialino, tejidos ajenos a una estructura endocárdica móvil. Tampoco está formada por miocardio o pericardio fibroso, ni por músculo liso con lámina elástica interna propia de un vaso.",
    keyPoint: "Valva: endocardio plegado con núcleo de colágeno denso.",
  },
  "car-q10": {
    mechanism:
      "Las fibras de Purkinje son cardiomiocitos especializados en conducción rápida en el subendocardio ventricular: son más grandes y pálidas, con escasas miofibrillas y abundante glucógeno, rasgos que les permiten conducir el impulso a las células de trabajo y resistir mejor la hipoxia.",
    whyNot:
      "No son más pequeñas ni oscuras: esa imagen corresponde a los miocitos ventriculares de trabajo, llenos de miofibrillas. Tampoco tienen núcleos múltiples periféricos como el músculo esquelético, ni carecen de membrana o núcleo, pues son células completas y funcionales.",
    keyPoint: "Purkinje: grande, pálida, mucho glucógeno, poca miofibrilla.",
  },
  "car-q11": {
    mechanism:
      "En la fase 2 del potencial de acción ventricular, la entrada sostenida de calcio por canales tipo L se equilibra con la salida de potasio, manteniendo la meseta cerca de 0 mV durante unos 200-300 ms; el calcio entrante dispara además la liberación de calcio del retículo sarcoplásmico que contrae al miocito.",
    whyNot:
      "La entrada rápida de sodio por canales dependientes de voltaje explica el ascenso de la fase 0, no la meseta. La salida de calcio del retículo activa la contracción, pero no mantiene el voltaje, y no hay cierre simultáneo de todos los canales: precisamente hay canales abiertos con flujos en sentidos opuestos.",
    keyPoint: "Meseta: entra calcio tipo L y sale potasio; voltaje en empate.",
  },
  "car-q12": {
    mechanism:
      "Al aumentar el retorno venoso en diástole, la precarga estira las fibras ventriculares y, dentro del rango fisiológico, optimiza el traslape actina-miosina y la sensibilidad al calcio, generando mayor fuerza de contracción y mayor volumen sistólico sin cambio inicial de frecuencia ni de contractilidad intrínseca.",
    whyNot:
      "El volumen sistólico no disminuye, porque el estiramiento moderado aumenta la fuerza desarrollada en lugar de reducirla. La poscarga constante no impide que cambie el gasto, pues este aumenta por mayor precarga, y no ocurre una vasodilatación refleja inmediata que haga caer la presión arterial.",
    keyPoint: "Frank-Starling: más precarga, fibra más estirada, más eyección.",
  },
  "car-q13": {
    mechanism:
      "A lo largo del capilar la presión hidrostática desciende desde el extremo arterial mientras la presión oncótica plasmática, debida a las proteínas, permanece casi constante; en el extremo venular la fuerza oncótica neta supera a la hidrostática y el líquido intersticial regresa al vaso, quedando solo un pequeño remanente para la linfa.",
    whyNot:
      "No hay ausencia de intercambio por presiones iguales: el gradiente neto cambia de sentido a lo largo del capilar. La filtración predomina en el extremo arterial, no en el venular, y el sistema linfático drena únicamente el exceso que no se reabsorbe, no la totalidad del líquido.",
    keyPoint: "Venular: la oncótica gana y el líquido regresa al capilar.",
  },
  "car-q14": {
    mechanism:
      "En la estenosis aórtica grave la válvula estrecha impone una sobrecarga de presión al ventrículo izquierdo, que se hipertrofia; al esfuerzo el gasto no puede aumentar, aparecen angina por mayor demanda y menor perfusión coronaria, síncope por caída del gasto y disnea por elevación de las presiones de llenado.",
    whyNot:
      "La insuficiencia mitral produce un soplo sistólico que irradia a la axila por reflujo a la aurícula izquierda, no un soplo eyectivo a las carótidas. La comunicación interventricular genera típicamente un soplo holosistólico en el borde esternal izquierdo, y la pericarditis constrictiva cursa con falla derecha y pulso paradójico, sin soplo eyectivo irradiado a carótidas.",
    keyPoint:
      "Angina + síncope de esfuerzo + soplo a carótidas: estenosis aórtica.",
  },
  "car-q15": {
    mechanism:
      "Ante fiebre prolongada, soplo nuevo y bacteriemia tras un procedimiento dental se sospecha endocarditis infecciosa: bacterias colonizan vegetaciones de plaquetas y fibrina sobre una válvula, y el diagnóstico tipo Duke exige hemocultivos repetidos tomados antes del antibiótico y ecocardiograma para demostrar vegetación o complicación valvular.",
    whyNot:
      "Administrar antibióticos sin cultivar esteriliza la sangre y borra el agente causal, dificultando el tratamiento dirigido y su duración adecuada. Troponina y radiografía no demuestran vegetaciones ni bacteriemia persistente, y repetir la exploración en una semana retrasa un diagnóstico con riesgo de embolias y destrucción valvular.",
    keyPoint:
      "Soplo nuevo + fiebre: hemocultivos primero, luego ecocardiograma.",
  },
  "car-q16": {
    mechanism:
      "En la insuficiencia cardíaca con fracción de eyección reducida, la activación crónica del sistema renina-angiotensina-aldosterona y del simpático remodela y dilata el ventrículo; bloquearla con IECA o ARA II reduce la poscarga y el remodelado ventricular y, demostrado en ensayos clínicos, la mortalidad.",
    whyNot:
      "Los diuréticos de asa alivian la congestión y los síntomas, pero no han mostrado por sí solos reducir la mortalidad. La digoxina mejora síntomas y hospitalizaciones sin prolongar la supervivencia, y la nitroglicerina es un vasodilatador venoso útil en isquemia o síntomas, sin beneficio demostrado de mortalidad en este contexto.",
    keyPoint: "IECA/ARA II: bloquean neurohormonas y sí reducen mortalidad.",
  },
  "h-q15_1": {
    mechanism:
      "De adentro hacia afuera la pared cardíaca comprende endocardio (endotelio y tejido conjuntivo subendocárdico), miocardio (músculo estriado cardíaco, el más grueso en el ventrículo izquierdo) y epicardio (mesotelio visceral del pericardio seroso con tejido subepicárdico).",
    whyNot:
      "Íntima, media y adventicia son las capas de un vaso sanguíneo, no la organización propia de toda la pared cardíaca. El pericardio fibroso queda fuera del epicardio, y la cápsula de Bowman es una estructura renal sin relación con el corazón.",
    keyPoint: "Corazón adentro→afuera: endocardio, miocardio, epicardio.",
  },
  "h-q15_2": {
    mechanism:
      "El nódulo sinoauricular en la aurícula derecha inicia el impulso con la mayor frecuencia intrínseca; tras el retraso nodal AV, el haz de His y sus ramas, las fibras de Purkinje distribuyen rápidamente la activación en el subendocardio ventricular para una contracción coordinada.",
    whyNot:
      "El nódulo AV es relevo y marcapasos de escape, no el marcapasos fisiológico normal, y las células mioepiteliales no forman parte del sistema de conducción ventricular. El haz de His conduce, pero no es el marcapasos dominante, y los pericitos y los cuerpos de Weibel-Palade pertenecen a la microcirculación y al endotelio, respectivamente.",
    keyPoint: "SA marca el ritmo; Purkinje reparte el impulso ventricular.",
  },
  "h-q15_3": {
    mechanism:
      "Las venas, de baja presión, tienen túnica media delgada, luz amplia e irregular o colapsada y una adventicia relativamente gruesa que les da capacitancia para almacenar la mayor parte del volumen sanguíneo; en las extremidades presentan válvulas semilunares que evitan el reflujo gravitacional.",
    whyNot:
      "La túnica media gruesa, la luz circular y las láminas elásticas prominentes describen arterias, que soportan presión alta. Las venas sí tienen vasa vasorum en paredes mayores, no tienen 40-70 láminas de elastina como la aorta, y conservan endotelio plano simple con túnica íntima.",
    keyPoint:
      "Vena: pared delgada, luz irregular, adventicia gruesa y válvulas.",
  },
  "h-q15_4": {
    mechanism:
      "Las arterias elásticas, como la aorta y el tronco pulmonar, tienen una túnica media con 40 a 70 láminas fenestradas de elastina que amortiguan la pulsatilidad (efecto Windkessel); las arterias musculares tienen predominio de músculo liso entre láminas elásticas interna y externa definidas, lo que les permite regular la distribución del flujo.",
    whyNot:
      "Ningún tipo carece de túnica media o de endotelio: ambos conservan íntima endotelial y una media desarrollada. Las arterias musculares tienen muchas capas de músculo liso, no una sola, y sí poseen lámina elástica interna; las válvulas semilunares se localizan en la salida ventricular y en venas de extremidades, no a lo largo de las arterias elásticas.",
    keyPoint: "Elástica = muchas láminas de elastina; muscular = músculo liso.",
  },
  "h-q15_5": {
    mechanism:
      "Los capilares se clasifican en continuos, con uniones estrechas y lámina basal íntegra; fenestrados, con poros transcelulares; y sinusoidales, de luz amplia e irregular, sin diafragma y con lámina basal discontinua. Los sinusoides permiten el paso de proteínas y células y predominan en hígado, bazo y médula ósea.",
    whyNot:
      "Los sinusoides no son exclusivos del cerebro, que usa capilares continuos con barrera hematoencefálica. Elásticos, musculares y linfáticos no son los tres tipos de capilares, los fenestrados sí presentan poros, y todos los capilares pueden asociarse a pericitos aunque sea en distinta medida.",
    keyPoint: "Sinusoides: hígado, bazo y médula ósea; paso libre.",
  },
  "h-q15_6": {
    mechanism:
      "Los cuerpos de Weibel-Palade son orgánulos alargados del endotelio vascular que almacenan el factor de von Willebrand en túbulos internos; ante lesión o activación endotelial se fusionan con la membrana y liberan el factor, que media la adhesión plaquetaria al colágeno subendotelial.",
    whyNot:
      "Los corpúsculos de Hassall son del timo, los gránulos de Birbeck de las células de Langerhans y los cuerpos de Nissl de las neuronas. Ninguno almacena factor de von Willebrand endotelial para la hemostasia primaria.",
    keyPoint: "Weibel-Palade guarda factor de von Willebrand endotelial.",
  },
  "h-q15_7": {
    mechanism:
      "La arteriola mantiene una luz redondeada y estrecha gracias a una o más capas concéntricas de músculo liso en su túnica media, que contraen el vaso y controlan la resistencia distal; la vénula poscapilar tiene pared fina, escaso músculo y luz más amplia e irregular a baja presión.",
    whyNot:
      "La vénula no posee más capas musculares que la arteriola: su túnica media es muy delgada. Ambas tienen endotelio en su íntima, y la arteriola sí tiene células musculares lisas, que son precisamente su rasgo distintivo.",
    keyPoint:
      "Arteriola: pared muscular gruesa y luz redonda; vénula: fina e irregular.",
  },
  "h-q15_8": {
    mechanism:
      "En la arteriola, las células endoteliales planas de la túnica íntima revisten la luz con núcleos que protruyen hacia ella, mientras los núcleos alargados de las células musculares lisas se disponen concéntricamente en la túnica media, formando la pared contráctil característica.",
    whyNot:
      "Los núcleos pegados a la luz son endoteliales, no fibras elásticas, que son componentes extracelulares ondulados. Los núcleos de la pared rosada son musculares lisos, no fibroblastos de adventicia, megacariocitos, adipocitos, pericitos ni cardiomiocitos.",
    keyPoint: "Pegados a la luz: endotelio; en la pared: músculo liso.",
  },
  "h-q15_9": {
    mechanism:
      "En el corte vascular, TI designa la túnica íntima endotelial, TM la túnica media de músculo liso y elastina, A la arteria de pared gruesa y luz redonda, V la vena de pared delgada y luz amplia, y Va los vasa vasorum, capilares que nutren la pared de los vasos grandes.",
    whyNot:
      "Tejido intersticial, túbulo medular, alvéolo, vellosidad o válvula no corresponden a las siglas del esquema vascular. Timo, axón, ventrículo, vaina de mielina, ojo, trompa, amígdala o vejiga son estructuras de otros tejidos y no describen este corte.",
    keyPoint: "TI íntima, TM media, A arteria, V vena, Va vasa vasorum.",
  },
  "h-q15_10": {
    mechanism:
      "El endotelio no es solo un revestimiento pasivo: mantiene una superficie antitrombogénica, regula la permeabilidad y libera óxido nítrico vasodilatador y endotelina vasoconstrictora para ajustar el tono; la arteria desarrolla una túnica media gruesa de músculo liso y elastina para soportar y regular la presión sistémica alta.",
    whyNot:
      "Los núcleos endoteliales no contraen la sangre ni fabrican eritrocitos. La vena soporta presiones mucho menores que la arteria, y ambas difieren claramente en el grosor de su túnica media: la arterial es mucho más gruesa.",
    keyPoint:
      "Endotelio regula tono y coagulación; la arteria aguanta presión.",
  },
  "h-q15_11": {
    mechanism:
      "La arteria elástica almacena energía mecánica en sus 40 a 70 láminas fenestradas de elastina durante la sístole aórtica y la devuelve en diástole, convirtiendo el flujo pulsátil ventricular en flujo continuo distal: es el efecto Windkessel.",
    whyNot:
      "La aorta no contiene anillos de cartílago que deban evitar su colapso respiratorio. Los discos intercalares unen cardiomiocitos y no rellenan la media arterial, y las fibras reticulares de colágeno tipo III no constituyen por sí solas el componente elástico ondulado dominante.",
    keyPoint: "Elastina aórtica se estira en sístole y empuja en diástole.",
  },
  "h-q15_12": {
    mechanism:
      "Los pericitos son células mesenquimatosas contráctiles que comparten la lámina basal con el endotelio de capilares continuos y vénulas poscapilares; con prolongaciones que abrazan parcialmente el vaso, estabilizan la pared, regulan el flujo local y participan en la reparación y la angiogénesis microvascular.",
    whyNot:
      "Los podocitos son epitelio visceral glomerular renal con hendiduras de filtración, no células contráctiles pericapilares sistémicas. Las células de Schwann producen mielina periférica y los neumocitos tipo II producen surfactante alveolar, sin función perivascular capilar.",
    keyPoint:
      "Pericito abraza el capilar y lo estabiliza desde la lámina basal.",
  },
  "h-q15_13": {
    mechanism:
      "La permeabilidad capilar aumenta de forma escalonada: los continuos, con uniones estrechas y lámina basal íntegra, restringen el paso en músculo y sistema nervioso central; los fenestrados, con poros de 70 a 80 nm y lámina basal continua, aceleran la filtración y la secreción; y los sinusoidales, con grandes brechas, permiten el paso de macromoléculas y células.",
    whyNot:
      "Los continuos no permiten el paso libre de eritrocitos y la barrera hematoencefálica es continua, no sinusoidal. Los fenestrados sí conservan endotelio y lámina basal continua, y los sinusoidales no tienen tres capas de músculo liso ni válvulas, propios de vasos mayores.",
    keyPoint:
      "Continuo protege, fenestrado filtra, sinusoidal deja pasar células.",
  },
  "h-q15_14": {
    mechanism:
      "A igual calibre, la arteria muestra luz redondeada mantenida, túnica media muscular gruesa y lámina elástica interna ondulada para resistir la presión sistémica; la vena tiene luz amplia y frecuentemente colapsada, media delgada y adventicia predominante, funcionando como vaso de capacitancia a baja presión.",
    whyNot:
      "La vena no impulsa sangre a 120 mmHg con una media gruesa, pues opera a pocos mmHg como reservorio. La arteria sí tiene endotelio y carece de válvulas en su trayecto, y ambos vasos difieren en grosor parietal y contenido de músculo liso.",
    keyPoint: "Arteria redonda y firme; vena amplia, colapsada y flácida.",
  },
  "h-q15_15": {
    mechanism:
      "La aorta almacena energía elástica en sístole y la devuelve en diástole, manteniendo flujo y presión entre latidos (efecto Windkessel); en los capilares la velocidad media es mínima porque, por continuidad (v = Q/A), su enorme área transversal total reduce la velocidad a décimas de mm/s, dando tiempo para la difusión e intercambio.",
    whyNot:
      "La aorta no tiene válvulas semilunares cada 2 cm, solo en su origen, y los capilares carecen de túnica media gruesa. La aorta no se contrae con músculo esquelético, el área capilar total es la mayor y no la menor del árbol vascular, y la presión capilar es mucho menor que 120 mmHg.",
    keyPoint: "Aorta Windkessel; capilar lento por su enorme área total.",
    trap: "Confundir el área de un solo capilar, minúscula, con el área transversal total capilar, la mayor del árbol: por eso la sangre va lento ahí.",
  },
  "h-q15_16": {
    mechanism:
      "La aterosclerosis inicia con disfunción y daño endotelial: las lipoproteínas LDL se retienen y oxidan en la íntima, reclutan monocitos que se convierten en macrófagos espumosos, y las células musculares lisas migran desde la media proliferando bajo una cápsula fibrosa, formando la placa fibrolipídica que estrecha la luz.",
    whyNot:
      "El endotelio no se transforma en epitelio plano estratificado queratinizado. Los discos intercalares son estructuras de cardiomiocitos y no desaparecen como evento inicial de la placa, y no hay proliferación de células de Purkinje en la adventicia arterial.",
    keyPoint:
      "Placa: LDL oxidada + macrófagos espumosos bajo endotelio dañado.",
    trap: "La estría grasa aún no obstruye: la placa se forma cuando aparece la cápsula fibrosa sobre el núcleo lipídico.",
  },
};
