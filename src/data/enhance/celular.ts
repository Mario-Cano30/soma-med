import type { QuestionBoost } from "../question-enhance";

export const BOOST: Record<string, QuestionBoost> = {
  "cel-q1": {
    simple:
      "La hematoxilina es un colorante básico: se pega al núcleo (ácidos nucleicos) y lo pinta de morado.",
    why: "Distinguir basófilo de eosinófilo es la base de leer cualquier H&E: núcleo morado, citoplasma y colágeno rosas.",
    trap: "El glucógeno no se ve con hematoxilina: necesita PAS. El colágeno se ve rosa con eosina.",
    mechanism:
      "La hematoxilina, colorante básico, se une a estructuras ácidas (basófilas): los ácidos nucleicos del núcleo, los ribosomas del RER y el cartílago. La eosina, ácida, tiñe de rosa lo básico o proteico: citoplasma, colágeno y eritrocitos.",
    whyNot:
      "Las membranas basales y el colágeno se tiñen con eosina, PAS o tricrómico, no con hematoxilina. Los gránulos de glucógeno se ven con PAS. La hematoxilina marca ácidos nucleicos del núcleo.",
    keyPoint: "Hematoxilina = básica = tiñe lo ácido (núcleo morado). Eosina = ácida = tiñe lo básico (rosa).",
  },
  "cel-q2": {
    simple: "El PAS pinta de magenta los azúcares: glucógeno, mucinas y membranas basales.",
    why: "Es la tinción de elección cuando sospechas glucógeno o membrana basal, como en biopsias renales.",
    trap: "El tricrómico separa colágeno de músculo; la impregnación argéntica marca fibras reticulares. Ninguno resalta glucógeno.",
    mechanism:
      "El ácido peryódico oxida los hidratos de carbono (glucógeno, mucinas, glucoproteínas, membranas basales) generando aldehídos, que el reactivo de Schiff tiñe de magenta. Con diastasa previa se digiere el glucógeno y se confirma cuál magenta es glucógeno.",
    whyNot:
      "H&E no distingue carbohidratos de forma específica. El tricrómico de Masson diferencia colágeno (azul) de músculo (rojo). La impregnación argéntica tiñe fibra reticular y axones. El PAS es el que demuestra glucógeno y membranas basales.",
    keyPoint: "PAS = magenta para carbohidratos: glucógeno (se digiere con diastasa), mucinas y membranas basales.",
  },
  "cel-q3": {
    simple: "Los alvéolos necesitan una pared finísima: epitelio simple plano para que el oxígeno pase rápido.",
    why: "El grosor de la barrera decide la difusión: por eso el edema o la fibrosis alveolar dificultan el oxígeno.",
    trap: "El estratificado plano protege de la fricción (piel, esófago) y el cilíndrico absorbe o secreta: no son para difundir gases.",
    mechanism:
      "El alvéolo está tapizado por neumocitos tipo I, células planas que forman una capa de espesor mínimo sobre la lámina basal capilar: distancia de difusión de fracciones de micra para O2 y CO2. El neumocito tipo II (cúbico) repara y produce surfactante, pero no cubre la superficie principal.",
    whyNot:
      "El simple cilíndrico no permite difusión rápida de gases: está hecho para absorción y secreción. El estratificado plano resiste la fricción (piel, esófago). El cúbico estratificado recubre conductos sudoríparos. Solo el simple plano minimiza el grosor.",
    keyPoint: "Alvéolo = simple plano (neumocito tipo I): mínima barrera para el intercambio gaseoso.",
  },
  "cel-q4": {
    simple: "Después de tejido viene órgano: varios tejidos juntos forman una pieza con función propia.",
    why: "Ordenar los niveles (célula → tejido → órgano → sistema → organismo) aclara de qué se ocupa cada ciencia: histología frente a anatomía.",
    trap: "El nivel celular y el químico son ANTERIORES al tisular; el sistémico es posterior al orgánico.",
    mechanism:
      "La jerarquía clásica asciende: átomos/moléculas → células → tejidos (cuatro básicos: epitelial, conjuntivo, muscular, nervioso) → órganos (dos o más tejidos con función coordinada) → sistemas → organismo. De tejido a lo siguiente en la escala es el órgano.",
    whyNot:
      "El nivel celular precede al tisular: es anterior. El sistémico reúne varios órganos: es posterior. El químico es el más básico de todos. El inmediato siguiente al tejido es el órgano.",
    keyPoint: "Célula → tejido → ÓRGANO → sistema → organismo.",
  },
  "cel-q5": {
    simple: "La cadena respiratoria vive en la membrana interna de la mitocondria, plegada en crestas.",
    why: "Ahí se genera la mayor parte del ATP celular: entender su ubicación explica por qué las células que más consumen energía tienen más mitocondrias y crestas.",
    trap: "En la matriz ocurre el ciclo de Krebs y en el citosol la glucólisis: no confundas cada etapa con su sede.",
    mechanism:
      "En la membrana mitocondrial interna (rica en cardiolipina, sin colesterol) están los complejos I–IV de la cadena transportadora de electrones y la ATP sintasa: el gradiente de protones entre el espacio intermembrana y la matriz impulsa la fosforilación oxidativa. La matriz aloja el ciclo de Krebs y la β-oxidación.",
    whyNot:
      "La matriz mitocondrial alberga el ciclo de Krebs, no la fosforilación oxidativa. El retículo endoplásmico liso sintetiza lípidos y detoxifica. El citosol realiza la glucólisis. Solo la membrana interna tiene los complejos y la ATP sintasa.",
    keyPoint: "Fosforilación oxidativa = membrana mitocondrial interna (crestas). Krebs = matriz.",
  },
  "cel-q6": {
    simple: "Por cada ATP que gasta, la bomba saca 3 sodios y mete 2 potasios.",
    why: "Ese 3:2 es electrogénico (deja más cargas negativas adentro) y mantiene el potencial de membrana y el volumen celular.",
    trap: "Invertir los iones (meter Na+ y sacar K+) o igualar las cargas (3 y 3) rompe la estequiometría real.",
    mechanism:
      "Con cada ATP hidrolizado, la Na+/K+-ATPasa expulsa 3 Na+ al exterior e introduce 2 K+: neto de una carga positiva hacia afuera, contribuyendo a la negatividad interna del potencial de reposo y al control osmótico del volumen.",
    whyNot:
      "Introducir 3 Na+ y expulsar 2 K+ invierte la dirección fisiológica. Expulsar 2 Na+ e introducir 3 K+ también la invierte. Expulsar 3 Na+ e introducir 3 K+ ignoraría la carga neta: la bomba mueve 2 K+, no 3.",
    keyPoint: "Bomba Na+/K+: 3 Na+ fuera, 2 K+ dentro por ATP (electrogénica).",
  },
  "cel-q7": {
    mechanism:
      "El aparato de Golgi recibe del RER proteínas nacientes, las modifica (glucosilación, fosforilación, adición de manosa-6-fosfato para el lisosoma), las clasifica y las empaqueta en vesículas hacia la membrana, el lisosoma o la secreción. Es la central de distribución de la célula.",
    whyNot:
      "El lisosoma es el destino de muchas vesículas, no el clasificador. El peroxisoma importa sus propias enzimas desde ribosomas libres. El proteasoma degrada proteínas marcadas con ubiquitina, no las glucosila ni clasifica.",
    keyPoint: "RER fabrica, Golgi modifica y clasifica, la vesícula entrega.",
  },
  "cel-q8": {
    mechanism:
      "En MET la membrana de 7.5 nm se ve trilaminar: dos líneas densas (osmiófilas) de 2.5 nm correspondientes a las cabezas polares teñidas por osmio, separadas por un espacio lúcido central de 2.5 nm que corresponde a las colas acilo hidrofóbicas.",
    whyNot:
      "Una sola línea densa correspondería a una membrana incompleta. Tres líneas densas con dos espacios lúcidos no es el patrón real. Un espacio lúcido entre dos capas de glucocáliz describiría otra estructura: el glucocáliz es una capa externa adicional, no la unidad de membrana.",
    keyPoint: "MET trilaminar: densa (cabeza) – clara (colas) – densa (cabeza) = 7.5 nm.",
  },
  "cel-q9": {
    why: "Saber qué mecanismo gasta ATP decide qué esperar cuando falla la energía (isquemia) o la bomba (digitálicos).",
    mechanism:
      "La difusión facilitada usa proteínas transportadoras (canales o transportadores) a favor del gradiente electroquímico, sin gasto de ATP. El transporte activo primario usa ATP directamente (bombas como Na+/K+-ATPasa, H+-ATPasa) para mover solutos en contra del gradiente; el secundario aprovecha un gradiente creado por una bomba.",
    whyNot:
      "La difusión facilitada no ocurre contra el gradiente: eso lo hace el activo. No transporta solo gases: los gases difunden de forma simple. Y el transporte activo primario sí requiere ATP: es su definición.",
    keyPoint: "Facilitada = proteína + a favor + sin ATP. Activa primaria = bomba + contra + ATP.",
  },
  "cel-q10": {
    why: "Las microvellosidades explican por qué el intestino absorbe tanto y por qué la atrofia de las vellosidades causa malabsorción.",
    mechanism:
      "Las microvellosidades son proyecciones de la membrana apical sostenidas por haces de actina F (fimbrina y villina) que forman el borde en cepillo del enterocito: multiplican hasta 20 veces la superficie de absorción sin movimiento activo (el moco lo mueve el cilio, no la microvellosidad).",
    whyNot:
      "Los cilios móviles barren el moco con axonema 9+2 y consumen ATP: mueven, no absorben. Los flagelos impulsan líquido (espermatozoide). Los estereocilios son microvellosidades largas no móviles de epidídimo y oído interno, no la especialidad absortiva intestinal clásica.",
    keyPoint: "Borde en cepillo = microvellosidades de actina: superficie de absorción, no movimiento.",
  },
  "cel-q11": {
    why: "Los planos orientan cualquier imagen médica o cirugía: sagital separa izquierda de derecha.",
    mechanism:
      "El plano sagital es vertical antero-posterior: divide en porciones derecha e izquierda (mediano si pasa por la línea media). El coronal (frontal) separa anterior de posterior y el transversal (axial) superior de inferior. La terminología de cortes en imagenología usa estos planos.",
    whyNot:
      "El coronal divide en delante y atrás. El transversal en arriba y abajo. El oblicuo es un plano inclinado que no corresponde a un corte estándar. Solo el sagital separa derecha e izquierda.",
    keyPoint: "Sagital = derecha/izquierda · Coronal = adelante/atrás · Transversal = arriba/abajo.",
  },
  "cel-q12": {
    mechanism:
      "Los filamentos intermedios son específicos de estirpe: las citoqueratinas identifican epitelio (carcinoma), vimentina mesénquima (sarcoma), desmina músculo, CD45 leucocitos, GFAP glía. En un tumor metastásico poco diferenciado, el panel de inmunohistoquímica revela el origen: citoqueratina positiva confirma origen epitelial.",
    whyNot:
      "La vimentina marca tejido mesenquimatoso (aunque puede coexpresarse en carcinomas). La desmina es de músculo. El CD45 es antígeno leucocitario común: marcaría linfoma o leucemia, no carcinoma. Solo las citoqueratinas son el marcador epitelial clásico.",
    keyPoint: "Citoqueratina = epitelio · vimentina = mesénquima · desmina = músculo · CD45 = leucocitos.",
  },
  "cel-q13": {
    why: "Reconocer necrosis caseosa orienta hacia granulomas por tuberculosis o micosis, y su estudio obliga a buscar el agente.",
    mechanism:
      "La necrosis caseosa (de «queso»: blanquecina y friable) ocurre cuando macrófagos y linfocitos T rodean al patógeno intracelular (Mycobacterium tuberculosis) formando granulomas con células gigantes de Langhans: la muerte celular deja restos amorfos eosinófilos con pérdida de arquitectura. También aparece en micosis profundas.",
    whyNot:
      "El infarto de miocardio da necrosis coagulativa; la pancreatitis aguda, necrosis grasa enzimática con saponificación; la gangrena diabética combina coagulativa y licuefactiva con infección. Ninguna tiene el aspecto caseoso del granuloma tuberculoso.",
    keyPoint: "Caseosa = granuloma tuberculoso («queso»). Infarto = coagulativa. Absceso = licuefactiva.",
  },
  "cel-q14": {
    why: "El potencial de reposo es la base de la excitabilidad: entender qué lo determina explica cómo actúa el anestésico local (bloquea Na+) o cómo cambia el K+ sérico.",
    mechanism:
      "El potencial de reposo (−70 mV) lo fija sobre todo la alta permeabilidad al K+ por canales de fuga: el K+ sale a favor de su gradiente y deja el interior negativo. La Na+/K+-ATPasa mantiene los gradientes iónicos (3 Na+ fuera, 2 K+ dentro) y aporta una pequeña negatividad extra. La ecuación de Goldman cuantifica el resultado ponderando las permeabilidades.",
    whyNot:
      "La permeabilidad al Na+ es mínima en reposo (sus canales están cerrados). La bomba describe 2 K+ hacia DENTRO y 3 Na+ hacia fuera, al revés. La entrada de Ca2+ por canales dependientes de voltaje participa en la excitación, no en el reposo. El factor dominante es la fuga de K+.",
    keyPoint: "Reposo = K+ fugándose afuera (interior negativo), gradientes sostenidos por la bomba Na+/K+.",
  },
  "cel-q15": {
    why: "El fibroblasto explica la fibrosis (cicatriz, cirrosis): es el productor clave de la matriz extracelular.",
    mechanism:
      "El fibroblasto sintetiza colágena, elastina, fibras reticulares, glucosaminoglucanos y glucoproteínas de la matriz; en la cicatrización se activa a miofibroblasto que se contrae. Es la célula conjuntiva más abundante y su actividad define la reparación y la fibrosis.",
    whyNot:
      "El macrófago fagocita y libera citocinas. El mastocito libera histamina y heparina (alergia). El plasmocito secreta anticuerpos. Ninguno fabrica la matriz de colágeno como el fibroblasto.",
    keyPoint: "Fibroblasto = fábrica de colágeno y matriz (y miofibroblasto en la cicatriz).",
  },
  "cel-q16": {
    why: "Apoptosis y necrosis se tratan distinto: la necrosis libera contenido y genera inflamación, la apoptosis es silenciosa y programada.",
    mechanism:
      "La apoptosis es programada, dependiente de caspasas: la célula se encoge, condensa su cromatina, se fragmenta en cuerpos apoptóticos que se fagocitan sin derramar contenido ni inflamar. La necrosis es una muerte accidental por daño (isquemia, tóxico, trauma): la célula se hincha, se rompe la membrana y se libera contenido que atrae neutrófilos e inflamación.",
    whyNot:
      "La ruptura de membrana con liberación de contenido, la hinchazón de organelos con lisis y la respuesta inflamatoria intensa son rasgos de NECROSIS, exactamente lo opuesto a la apoptosis.",
    keyPoint: "Apoptosis = encoge, caspadas, sin inflamación. Necrosis = hincha, rompe, inflama.",
  },
  "h-q23_1": {
    mechanism:
      "Los fosfolípidos son anfipáticos: cabeza polar hidrofílica hacia el agua y dos colas acilo hidrofóbicas hacia el centro. En medio acuoso se autoensamblan en bicapa (efecto hidrofóbico) sin gasto de energía. El colesterol, hasta relación 1:1, intercala su OH junto a las cabezas polares y su anillo rígido restringe el movimiento de las colas: a temperatura fisiológica disminuye la fluidez y refuerza la barrera; a baja temperatura evita el empaquetamiento cristalino. Una cola insaturada cis aumenta la fluidez.",
    whyNot:
      "No son completamente hidrofóbicos: tienen cabeza polar. No son proteínas integrales: son lípidos. Y no carecen de ácidos grasos: sus colas acilo SON ácidos grasos.",
    keyPoint: "Anfipático → bicapa espontánea; colesterol = amortiguador de fluidez y barrera.",
  },
  "h-q23_2": {
    mechanism:
      "La criofractura congelan la muestra a −160 °C y la parte con cuchilla: la fractura sigue el plano hidrofóbico más débil del centro de la bicapa, separando la hojuela interna (cara P, protoplásmica/citoplasmática, más rica en proteínas integrales) de la externa (cara E, extracelular). El material replicado muestra las partículas proteicas de cada hemicapa.",
    whyNot:
      "El glucocáliz apical no es una cara de fractura. La lámina basal y la reticular son estructuras subyacentes: no se separan por fractura de la bicapa. Las caras nuclear y mitocondrial no corresponden a esta técnica.",
    keyPoint: "Criofractura: cara P (interna) y cara E (externa) separadas por el plano hidrofóbico.",
  },
  "h-q23_3": {
    mechanism:
      "Las proteínas integrales atraviesan la bicapa (canales, bombas, receptores, integrinas: unidas a lípidos); las periféricas se asocian a una cara, típicamente la citoplasmática, con segundos mensajeros y citoesqueleto. Las balsas lipídicas (lipid rafts) son microdominios enriquecidos en colesterol y glucoesfingolípidos que concentran receptores para señalización rápida. El glucocáliz está en la cara EXTERNA, no interna.",
    whyNot:
      "Las periféricas no forman canales iónicos múltiples: no atraviesan la bicapa. Las balsas lipídicas no son regiones muy fluidas: son más ordenadas y empaquetadas. Y el glucocáliz no está en la cara interna: es externa.",
    keyPoint: "Integrales atraviesan; periféricas se asocian a una cara; balsas = colesterol + glucoesfingolípidos.",
  },
  "h-q23_4": {
    mechanism:
      "El transporte pasivo va a favor del gradiente sin gastar ATP: la difusión simple (O2, benceno, ósmosis del agua) no necesita proteína; la difusión facilitada (glucosa por GLUT, iones por canales) SÍ requiere proteínas de canal o transportadoras. El transporte activo (primario con ATP o secundario con gradiente) y la endocitosis mediada por receptor también requieren energía o maquinaria.",
    whyNot:
      "La difusión simple no necesita proteína. El activo primario y secundario gastan energía (ATP directo o gradiente). La endocitosis mediada por receptor consume ATP y forma vesículas. Solo la difusión facilitada cumple: sin ATP, con proteína.",
    keyPoint: "Sin ATP pero con proteína = difusión facilitada.",
  },
  "h-q23_5": {
    mechanism:
      "La Na+/K+-ATPasa es un antiporte electrogénico de transporte activo primario: une 3 Na+ citosólicos, se fosforila (ATP), los expulsa, une 2 K+ extracelulares y se desfosforila al liberarlos dentro. Neto: saca 3 Na+ y mete 2 K+ por ATP, manteniendo gradientes y volumen celular.",
    whyNot:
      "Meter 3 Na+ y sacar 2 K+ invierte la dirección. El 2 Ca2+/2 Cl− es otro transportador (no esta bomba). Glucosa + Na+ en la misma dirección es un cotransporte secundario (SGLT), no la ATPasa.",
    keyPoint: "3 Na+ afuera, 2 K+ adentro, por cada ATP.",
  },
  "h-q23_6": {
    mechanism:
      "Los ligandos hidrofóbicos (esteroides, tiroxina) atraviesan la bicapa y unen receptores intracelulares (citosólicos o nucleares) que regulan genes; los polares usan receptores de superficie. El paracrino actúa en células cercanas, el endocrino por la sangre a distancia, el sináptico por neurotransmisores en la sinapsis y el yuxtacrino exige contacto directo (p. ej., Notch-Delta).",
    whyNot:
      "Los ligandos polares no atraviesan libremente: necesitan receptores de superficie. El endocrino no actúa solo sobre la misma célula (eso es autocrino). Y el sináptico sí usa neurotransmisores.",
    keyPoint: "Hidrofóbico → receptor intracelular; paracrino = vecino; yuxtacrino = contacto.",
  },
  "h-q23_7": {
    mechanism:
      "En la criofractura de la membrana plasmática, al separarse la bicapa por su plano hidrofóbico, las proteínas integrales transmembranales se ven como partículas globulares en las caras de fractura, más abundantes en la cara P (protoplásmica, interna) que en la E. Son la evidencia visual del modelo de mosaico fluido.",
    whyNot:
      "Los gránulos de glucógeno libres no están incrustados en la membrana. Los cristales de hidroxiapatita son del hueso. Los cuerpos de Nissl son cúmulos de RER del soma neuronal. Las partículas de las caras de fractura son proteínas.",
    keyPoint: "Partículas en las caras de fractura = proteínas integrales (más en la cara P).",
  },
  "h-q23_8": {
    mechanism:
      "Los metales pesados de la MET (osmio y plomo) se unen a las cabezas polares hidrofílicas de ambas caras produciendo dos bandas electrodensas de ~2.5 nm, separadas por el espacio claro central de las colas acilo hidrofóbicas: la imagen trilaminar clásica de la unidad de membrana.",
    whyNot:
      "Las líneas oscuras no son colesterol puro ni ADN mitocondrial. Y la membrana no es una pared celular: la pared vegetal es otra estructura gruesa externa.",
    keyPoint: "Oscuro = cabezas con osmio; claro = colas hidrofóbicas.",
  },
  "h-q23_9": {
    mechanism:
      "La glucosilación ocurre en el lumen del RER y del Golgi, topológicamente equivalente al exterior celular. Al fusionarse la vesícula secretora con la membrana plasmática por exocitosis, la cara luminal queda mirando hacia afuera: por eso los carbohidratos siempre están en la monocapa extracelular, donde participan en reconocimiento, adhesión y protección.",
    whyNot:
      "Los ribosomas libres no pegan glucosa a la membrana. Los fosfolípidos sí hacen flip-flop pero no determinan la orientación del glucocáliz. Y el glucocáliz no sintetiza nada: es una capa de carbohidratos.",
    keyPoint: "Lumen del RER/Golgi = exterior: por eso el glucocáliz queda afuera.",
  },
  "h-q23_10": {
    mechanism:
      "SGLT1 no hidroliza ATP directamente: es transporte activo secundario porque aprovecha el gradiente electroquímico de Na+ (entra a favor) creado por la Na+/K+-ATPasa basolateral, y lo usa para arrastrar glucosa contra su gradiente. Por eso la glucosa se absorbe en enterocito y túbulo proximal.",
    whyNot:
      "SGLT1 no usa dos moléculas de ATP directamente. No es un canal pasivo: cotransporta. Y no usa vesículas: eso sería endocitosis.",
    keyPoint: "Secundario = sin ATP propio, movido por el gradiente de Na+ que crea la bomba.",
  },
  "h-q23_11": {
    mechanism:
      "SGLT1 depende del gradiente de Na+ hacia el interior. Si se bloquea la bomba basolateral, el Na+ se acumula dentro, el gradiente se agota y la absorción de glucosa se detiene progresivamente: es el ejemplo clásico de cómo el transporte activo secundario depende del primario.",
    whyNot:
      "No se duplica: se agota. La glucosa no pasa por ósmosis (es grande y polar). Y SGLT1 no consume ATP directamente: depende del gradiente de la bomba.",
    keyPoint: "Sin bomba no hay gradiente de Na+; sin gradiente, SGLT1 se frena.",
  },
  "h-q23_12": {
    trap: "No confundas electrogénica (3:2) con neutra: si bombea el mismo número de cargas, no contribuiría al potencial de reposo.",
    mechanism:
      "La bomba es electrogénica porque mueve 3 cargas positivas hacia afuera y 2 hacia adentro: deja un déficit neto de cargas positivas intracelulares que contribuye a la negatividad del potencial de reposo. Además mantiene los gradientes iónicos y el volumen osmótico. Inhibirla con ouabaína o hipoxia permite entrada de Na+ y agua: edema celular.",
    whyNot:
      "Bombear 2 Na+ hacia dentro y 3 K+ hacia fuera invierte la estequiometría real. No transporta Ca2+ al retículo (eso es la SERCA). Y no funciona solo en eritrocitos maduros: está en todas las células, incluidos los eritrocitos.",
    keyPoint: "Electrogénica = 3+:2− neto hacia fuera. Inhibirla → Na+ y agua entran → edema.",
  },
  "h-q23_13": {
    trap: "CFTR no es solo un canal de Cl−: también regula ENaC y otros canales. Pero el moco espeso se explica por la menor hidratación luminal, no por destrucción de balsas.",
    mechanism:
      "En la fibrosis quística, la mutación de CFTR impide la salida de Cl− a la luz epitelial (respiratoria, pancreática), y la reabsorción de Na+ y agua por ENaC sigue activa: la capa mucosa luminal se deshidrata y el moco se vuelve espeso y viscoso, obstruyendo bronquiolos y conductos pancreáticos, con infecciones crónicas y malabsorción.",
    whyNot:
      "No aumenta la secreción de Cl−: se bloquea. No se destruyen las balsas lipídicas ricas en colesterol. Y no impide la síntesis de fosfatidilcolina del surfactante: el defecto es de transporte de cloruro y agua.",
    keyPoint: "CFTR mutado → menos Cl− y agua en la luz → moco espeso en pulmón y páncreas.",
  },
  "h-q24_1": {
    mechanism:
      "Los tres elementos del citoesqueleto se distinguen por diámetro: filamentos delgados de actina 5–8 nm (flexibles, con polaridad y ATP), filamentos intermedios 8–12 nm (rígidos, sin polaridad ni ATP, resistentes a la tensión) y microtúbulos 20–25 nm (cilindros huecos de tubulina, con polaridad y GTP, vías de transporte y huso).",
    whyNot:
      "Actina de 25 nm y filamentos intermedios de 2 nm invierten las cifras. Decir que todos miden 15 nm borra las diferencias. Actina de 50 nm y microtúbulos de 7 nm es también imposible: el microtúbulo es el más grueso.",
    keyPoint: "Actina 7 nm < intermedios 10 nm < microtúbulos 25 nm.",
  },
  "h-q24_2": {
    mechanism:
      "Timosina secuestra monómeros de actina G (impide polimerizar); la profilina los recarga con ATP y favorece la polimerización en el extremo +; la cofilina despolimeriza en el extremo −; Arp 2/3 nuclea ramificaciones; la gelsolina, con Ca2+, corta filamentos y bloquea el extremo +. Es un sistema dinámico de ensamblaje y desensamblaje.",
    whyNot:
      "Cofilina despolimeriza, no polimeriza. Dineína y cinesina son motores de microtúbulos. Tau y plectina no son reguladoras de la actina (Tau estabiliza microtúbulos; la plectina es un enlazador de filamentos intermedios).",
    keyPoint: "Timosina secuestra · profilina polimeriza · cofilina corta · gelsolina bloquea + con Ca2+.",
  },
  "h-q24_3": {
    mechanism:
      "El núcleo de la microvellosidad es un haz paralelo de actina F unido por enlaces cruzados de fimbrina y villina, anclado a la membrana plasmática por miosina I asociada a calmodulina, y apoyado en la red terminal de espectrina en la base.",
    whyNot:
      "Filamina forma redes de actina en la corteza celular y desmina es de músculo: no son las enlazadoras del haz. La tubulina γ está en el centrosoma y la nexina en los axonemas. Los neurofilamentos y GFAP son filamentos intermedios. El haz de microvellosidades es actina + fimbrina/villina.",
    keyPoint: "Microvellosidad: actina F + fimbrina/villina, anclada por miosina I y espectrina en la base.",
  },
  "h-q24_4": {
    mechanism:
      "Las queratinas 5/14 (basal) y 1/10 (suprabasal) son filamentos intermedios que se anclan a desmosomas (con desmogleínas) y hemidesmosomas (con integrinas), dando resistencia mecánica al epitelio. Su mutación provoca fragilidad celular y ampollas ante el roce: epidermólisis ampollosa epidermolítica.",
    whyNot:
      "Las queratinas no producen ATP ni son motores: son estructurales. No forman el huso mitótico: eso es tubulina.",
    keyPoint: "Queratina 5/14 y 1/10: anclan desmosomas/hemidesmosomas; su defecto → ampollas por fricción.",
  },
  "h-q24_5": {
    mechanism:
      "Los microtúbulos tienen su extremo − en el centrosoma y el + hacia la periferia. Con ATP, la cinesina camina hacia el extremo + (transporte anterógrado: del soma a la terminal) y la dineína citoplasmática hacia el − (retrógrado: de la terminal al soma). Los virus usan la dineína para llegar al soma.",
    whyNot:
      "Invertir (dineína al +, cinesina al −) es el error clásico. Ambas caminan sobre microtúbulos, no filamentos intermedios. Y la dineína no es bacteriana: existe en eucariotas (y en bacterias hay proteínas relacionadas, pero el transporte axonal es eucariota).",
    keyPoint: "Cinesina → + (anterógrado, al soma a la periferia). Dineína → − (retrógrado, regresa).",
  },
  "h-q24_6": {
    mechanism:
      "El proteasoma 26S (núcleo 20S + dos tapas 19S) degrada proteínas marcadas por poliubiquitinización con gasto de ATP. En el núcleo 20S, las subunidades α forman el anillo de reconocimiento (se unen a la ubiquitina por la tapa) y las β contienen los sitios catalíticos (proteasa tipo tripsina, quimotripsina, caspasas). La ubiquitina ligasa es quien pone la etiqueta.",
    whyNot:
      "Las subunidades β no sintetizan proteínas: degradan. No es fagocitosis de bacterias (eso es el lisosoma). Y no produce peróxido ni catalasa: eso es el peroxisoma.",
    keyPoint: "Ubiquitina = etiqueta; 20S α reconoce, β corta; ATP impulsa la degradación.",
  },
  "h-q24_7": {
    mechanism:
      "En el corte transversal de microvellosidades, los puntos oscuros son haces paralelos de filamentos delgados de actina (20–30 por haz) unidos por fimbrina y villina y anclados al velo terminal de espectrina: nada de microtúbulos.",
    whyNot:
      "El axonema 9+2 con brazos de dineína es del cilio móvil, no de la microvellosidad. La desmina es de músculo y no forma haces apicales intestinales. Las laminillas de mielina son otra estructura (envoltura axonal).",
    keyPoint: "Microvellosidad en MET: haz de actina + fimbrina/villina, no microtúbulos.",
  },
  "h-q24_8": {
    mechanism:
      "En el síndrome de Kartagener (discinesia ciliar primaria) falta o está mutada la dineína axonémica: sin brazos funcionales los dobletes de microtúbulos no se deslizan y el cilio 9+2 no bate. Resultado: sinusitis y bronquiectasias (moco no barrido), infertilidad masculina (flagelo inmóvil) y situs inversus por el fallo del cilio nodal embrionario.",
    whyNot:
      "La queratina 5/14 es epidérmica (ampollas). La banda 3 es del eritrocito. La hexosaminidasa α es lisosomal (Tay-Sachs). Ninguna explica cilios inmóviles.",
    keyPoint: "Kartagener = dineína ciliar defectuosa: moco no barrido + espermatozoides inmóviles + situs inversus.",
  },
  "h-q24_9": {
    mechanism:
      "Los dímeros de tubulina se polimerizan en el extremo + unidos a GTP: el casquete de GTP estabiliza el crecimiento. Si la hidrólisis a GDP supera la adición, el extremo se desestabiliza y ocurre «catástrofe» (despolimerización) o «rescate» (regreso al crecimiento): inestabilidad dinámica. La colchicina se une a la tubulina e impide la formación del huso, deteniendo la mitosis en metafase (por eso es un antimitótico clásico).",
    whyNot:
      "No usa ATP como la actina: la tubulina une GTP. Los microtúbulos no son permanentes: son dinámicos. Y el extremo + no se une al centrosoma: el − está anclado en el centrosoma.",
    keyPoint: "Tubulina-GTP estabiliza; GDP → catástrofe. Colchicina → sin huso → mitosis detenida.",
  },
  "h-q24_10": {
    mechanism:
      "Con el extremo − anclado en el centrosoma (COMT, γ-tubulina) y el + hacia la periferia, la cinesina camina hacia el + (transporte anterógrado, de la célula hacia la periferia) y la dineína citoplasmática hacia el − (retrógrado, hacia el centrosoma/soma).",
    whyNot:
      "La cinesina no va siempre al −: la mayoría de las cinesinas van al +. Ninguna camina sobre filamentos intermedios (esos no tienen polaridad para motores). Y la dineína existe en eucariotas, no solo en bacterias.",
    keyPoint: "Cinesina → extremo + · dineína → extremo −.",
  },
  "h-q24_11": {
    mechanism:
      "En la discinesia ciliar primaria, la ausencia de brazos de dineína axonémicos impide el deslizamiento de los dobletes de microtúbulos (9+2), con lo que los cilios respiratorios no barren el moco (infecciones crónicas, bronquiectasias) y los flagelos espermáticos no se mueven (infertilidad masculina).",
    whyNot:
      "La villina y fimbrina son de microvellosidades (no forman axonemas). La miosina II actúa en el anillo contráctil de la mitosis. El par central es de microtúbulos, no de filamentos intermedios. El defecto clásico de Kartagener es la dineína.",
    keyPoint: "Sin brazos de dineína, el 9+2 no se desliza: cilios y flagelos inmóviles.",
  },
  "h-q24_12": {
    trap: "El situs inversus es por el cilio nodal embrionario inmóvil; no es un defecto del corazón en sí. Y la infertilidad es masculina por el flagelo, no por el epitelio.",
    mechanism:
      "El síndrome de Kartagener (discinesia ciliar primaria) se debe a defectos de la dineína de los brazos axonémicos: falla el aclaramiento mucociliar (bronquiectasias, sinusitis), el flagelo espermático no bate (infertilidad) y el cilio nodal embrionario no determina la lateralidad, dando situs inversus en la mitad de los casos.",
    whyNot:
      "La miosina II del anillo contráctil no es ciliar. La queratina de desmosomas causa ampollas, no este cuadro. La clatrina participa en endocitosis. Solo la dineína ciliar explica los cuatro hallazgos juntos.",
    keyPoint: "Kartagener: dineína ciliar → bronquiectasias + sinusitis + situs inversus + infertilidad.",
  },
  "h-q24_13": {
    trap: "Los filamentos intermedios no indican grado de malignidad ni glucosilación: indican estirpe celular (origen del tejido).",
    mechanism:
      "A diferencia de actina y tubulina (ubicuas), los filamentos intermedios varían según la estirpe celular: queratina (epitelios), vimentina (mesénquima), desmina (músculo), GFAP (glía), neurofilamentos (neuronas). Por eso la inmunohistoquímica de un tumor poco diferenciado revela su origen: citoqueratina en carcinomas, desmina en rabdomiosarcomas, etc.",
    whyNot:
      "No miden velocidad de replicación de ADN. No indican solo el grado de glucosilación. Y no desaparecen en todas las células: se expresan según el tipo celular.",
    keyPoint: "Filamentos intermedios = huella de estirpe: identifican el origen de un tumor.",
  },
  "h-q25_1": {
    mechanism:
      "La PRS (partícula de reconocimiento de señal) reconoce el péptido señal de ~20 aminoácidos de la proteína naciente, la pausa y la lleva al receptor del RER, donde el ribosoma se acopla al translocón: la proteína entra al lumen del RER evitando el plegamiento prematuro en el citoplasma. Los cuerpos de Nissl son cúmulos basófilos de RER y polirribosomas del soma neuronal.",
    whyNot:
      "La PRS no degrada proteínas: eso es el proteasoma. El RER no sintetiza solo hormonas: hace proteínas de secreción, de membrana y lisosomales. Y los polirribosomas sí tienen ARNm: son varios ribosomas sobre un mismo ARNm.",
    keyPoint: "PRS reconoce el péptido señal y acopla el ribosoma al RER. Cuerpos de Nissl = RER neuronal.",
  },
  "h-q25_2": {
    mechanism:
      "El REL (acidófilo) sintetiza hormonas esteroideas, secuestra y libera Ca2+ (músculo esquelético: retículo sarcoplásmico), realiza glucosa-6-fosfatasa para liberar glucosa en el hepatocito y detoxifica con citocromo P450. Su hipertrofia por fármacos (fenobarbital) o alcohol explica la tolerancia farmacológica: más enzimas, más metabolismo, menos efecto del fármaco.",
    whyNot:
      "No sintetiza ribosomas (su RNA viene del núcleo) ni contiene fosfatasa ácida (lisosomal). No hace fosforilación oxidativa (mitocondria). No degrada gangliósidos GM2 (hexosaminidasa lisosomal, Tay-Sachs).",
    keyPoint: "REL: esteroides, Ca2+, glucosa-6-fosfatasa y detox P450 (tolerancia).",
  },
  "h-q25_3": {
    mechanism:
      "El transporte anterógrado RER→Golgi usa vesículas COP-II; COP-I regresa proteínas al RER. En el Golgi, las hidrolasas lisosomales reciben manosa-6-fosfato (en cis/media) y se unen a su receptor en la red trans-Golgi para ser empaquetadas en vesículas de clatrina hacia endosomas tardíos.",
    whyNot:
      "La clatrina no media el RER→Golgi (media endocitosis y trans-Golgi→lisosoma). COP-I es retrógrado, no anterógrado. Todas las proteínas no van al lisosoma: cada señal decide el destino. Y la dineína es un motor de microtúbulos, no una cubierta vesicular.",
    keyPoint: "COP-II va del RER al Golgi; COP-I regresa. Lisosomas = manosa-6-fosfato + clatrina.",
  },
  "h-q25_4": {
    mechanism:
      "El lisosoma mantiene pH ácido (4–6) con bombas H+-ATPasa, y su membrana está protegida por proteínas LAMP, LIMP y LGP que evitan la autodigestión. Sus ~50 hidrolasas ácidas digieren bacterias (fagolisosoma), material endocitado y organelos viejos (autofagia), dejando cuerpos residuales (lipofuscina). La deficiencia de hexosaminidasa α acumula GM2: Tay-Sachs.",
    whyNot:
      "La catalasa con hierro es propia del peroxisoma, no del lisosoma. Las porinas son de mitocondria y bacterias, no se asocian a enfermedad lisosomal. El HCl gástrico no es el mecanismo lisosomal: el pH se mantiene por la H+-ATPasa.",
    keyPoint: "Lisosoma: H+-ATPasa acidifica; hexosaminidasa α defectuosa → Tay-Sachs (GM2).",
  },
  "h-q25_5": {
    mechanism:
      "Los peroxisomas brotan del REL e importan sus enzimas desde ribosomas libres. Sus oxidasas generan H2O2 tóxico y la catalasa (tetrámero con hemo) lo neutraliza en agua y oxígeno. Además β-oxidan ácidos grasos de cadena muy larga y detoxifican alcohol. Sin peroxisomas (síndrome de Zellweger) hay acumulación de ácidos grasos de cadena muy larga y falla de la mielinización, con afectación hepatorrenal y cerebral grave.",
    whyNot:
      "La hexosaminidasa α es lisosomal (Tay-Sachs). La ATP sintasa es mitocondrial (y no causa miastenia, que es autoinmune contra receptores de acetilcolina). La glucosa-6-fosfatasa es del REL hepático (su déficit es la enfermedad de von Gierke).",
    keyPoint: "Peroxisoma: oxidasas producen H2O2 y catalasa lo destruye; sin él → Zellweger.",
  },
  "h-q25_6": {
    mechanism:
      "La membrana mitocondrial interna (MMI) no tiene colesterol y es rica en cardiolipina (proteína:lípido 3:1), lo que la hace impermeable a iones y sostiene la cadena respiratoria y la ATP sintasa; la externa tiene porinas permeables. Las proteínas entran guiadas por chaperonas Hsp70 a través de translocasas TOM (externa) y TIM (interna).",
    whyNot:
      "Esfingomielina y colesterol 1:1 describen la mielina, no la MMI. El glucocáliz (PAS+) es superficial. El ácido lisobifosfatídico no es el lípido clave de la MMI. La cardiolipina es la respuesta.",
    keyPoint: "MMI: cardiolipina + sin colesterol. Importación: Hsp70 → TOM → TIM.",
  },
  "h-q25_7": {
    mechanism:
      "Las crestas mitocondriales son pliegues de la membrana interna (rica en cardiolipina) que aumentan la superficie para la cadena respiratoria y la ATP sintasa. Las megamitocondrias de hepatocitos son un hallazgo clásico de consumo crónico de alcohol, que hipertrofia el REL y altera la mitocondria.",
    whyNot:
      "Las cisternas de Golgi no indican déficit de ribosomas. Los cuerpos de Hassall son tímicos (maduración de T). Los discos intercalares son del músculo cardiaco (contracción). Las crestas son mitocondriales.",
    keyPoint: "Crestas = membrana interna plegada = más superficie de ATP sintasa.",
  },
  "h-q25_8": {
    mechanism:
      "El dictiosoma de Golgi está polarizado: la cara cis (convexa) mira al RER y recibe vesículas COP-II; la trans (cóncava) mira a la membrana plasmática y emite vesículas secretoras y de clatrina. Las cisternas medias modifican los azúcares de forma secuencial: cada zona es una estación de una línea de producción.",
    whyNot:
      "La cara cis recibe, no emite lisosomas maduros (eso es la trans). El Golgi ES membranoso. Ambas caras no son iguales: la polaridad es su sello.",
    keyPoint: "Cis = convexa, recibe del RER. Trans = cóncava, exporta.",
  },
  "h-q25_9": {
    mechanism:
      "La lipofuscina es un cuerpo residual: después de la autofagia, los lisosomas no logran digerir del todo lípidos y proteínas oxidados, y el resto queda acumulado en células longevas posmitóticas (neuronas, cardiomiocitos, hepatocitos). Se ve como gránulos pardo-amarillentos y es el «pigmento de desgaste» del envejecimiento: no es patogénica por sí misma, sino marca de edad celular.",
    whyNot:
      "No son polirribosomas activos (esos son basófilos y hacen proteínas). No es calcio pineal (las arenillas son otra cosa). No son cristales de hemoglobina eritrocitaria.",
    keyPoint: "Lipofuscina = basura lisosomal no digerible: pigmento de envejecimiento.",
  },
  "h-q25_10": {
    mechanism:
      "En el cis-Golgi se fosforilan manosas específicas de las hidrolasas lisosomales formando manosa-6-fosfato (M6P). En la red trans-Golgi, los receptores de M6P las reconocen y las empaquetan en vesículas de clatrina hacia endosomas tardíos → lisosoma. Es la señal postal del lisosoma.",
    whyNot:
      "La secuencia KDEL es la señal de retorno al RER (para proteínas residentes del retículo). La poliubiquitinación dirige al proteasoma. El ácido siálico es una glucosilación terminal general, no la etiqueta lisosomal.",
    keyPoint: "Hidrolasa lisosomal = manosa-6-fosfato reconocida por receptor en trans-Golgi.",
  },
  "h-q25_11": {
    mechanism:
      "Las mitocondrias se adaptan a su función: en la corteza suprarrenal (esteroidogénesis) las crestas son tubulares, donde residen enzimas como CYP11A1 (escinden la cadena lateral del colesterol); en el cardiomiocito las crestas son laminares y muy densas, para máxima superficie de ATP sintasa y producción de ATP continua.",
    whyNot:
      "La célula suprarrenal sí tiene membrana interna con crestas (tubulares, no ausentes). El cardiomiocito no tiene crestas tubulares: las tiene laminares. Y no son 2 crestas simples: son numerosas.",
    keyPoint: "Crestas tubulares = esteroidogénesis; laminares densas = máximo ATP (corazón).",
  },
  "h-q25_12": {
    trap: "No es que las enzimas se queden en el Golgi: la M6P es la señal de envío; sin ella, la célula las secreta al exterior por defecto.",
    mechanism:
      "En la mucolipidosis II (enfermedad de células de inclusión) falla la adición de manosa-6-fosfato en el Golgi: las hidrolasas ácidas no son reconocidas por los receptores lisosomales y se secretan al espacio extracelular. Los lisosomas quedan vacíos de enzimas y acumulan sustratos no digeridos: inclusiones celulares, con afectación grave del desarrollo.",
    whyNot:
      "No quedan atrapadas en el aparato de Golgi: salen al exterior. No se transforman en peróxido de hidrógeno. Y no aumentan la testosterona: el problema es de tráfico enzimático.",
    keyPoint: "Sin M6P → hidrolasas secretadas fuera → lisosomas con basura acumulada.",
  },
  "h-q25_13": {
    trap: "El fenobarbital y el alcohol inducen el REL (P450), no el RER: más REL = más metabolismo = tolerancia, no más síntesis proteica.",
    mechanism:
      "El REL del hepatocito concentra las oxidasas de función mixta (citocromo P450) que hacen más hidrosoluble a fármacos y toxinas para excretarlas por bilis u orina. El fenobarbital y el alcohol crónicos inducen su proliferación: por eso la tolerancia farmacológica y las interacciones medicamentosas, y también el hígado graso asociado.",
    whyNot:
      "El nucleolo fabrica ribosomas (más síntesis proteica), no detoxifica. Los centriolos forman el huso, no metabolizan xenobióticos. Los melanosomas son pigmento epidérmico.",
    keyPoint: "Detox crónica → hipertrofia del REL (P450): tolerancia e interacciones.",
  },
};
