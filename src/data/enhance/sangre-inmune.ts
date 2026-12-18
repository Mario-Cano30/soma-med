import type { QuestionBoost } from "../question-enhance";

export const BOOST: Record<string, QuestionBoost> = {
  "san-q1": {
    simple:
      "El glóbulo rojo vive unos 4 meses (120 días) y luego el bazo y el hígado lo reciclan.",
    why: "Esa vida media explica por qué una anemia crónica necesita eritropoyesis continua y por qué la ictericia aparece cuando la destrucción supera la producción.",
    trap: "7 o 30 días son demasiado cortos y 1 año demasiado largo: el eritrocito maduro dura 120 días.",
    mechanism:
      "El eritrocito anucleado circula unos 120 días; pierde membrana y enzimas poco a poco hasta que los macrófagos de la pulpa roja del bazo y el hígado lo reconocen y lo destruyen (hemocateresis), reciclando el hierro del hemo. La médula ósea repone la pérdida de forma continua con eritropoyesis estimulada por la eritropoyetina.",
    whyNot:
      "7 días es la vida de muchos leucocitos (y de reticulocitos jóvenes) y 30 días no corresponde a ninguna célula estable; las plaquetas viven unos 10 días. Un año excede la longevidad del eritrocito: su supervivencia media es de 120 días.",
    keyPoint: "Eritrocito: 120 días de vida y luego el bazo lo recicla.",
  },
  "san-q2": {
    simple:
      "El neutrófilo es el más abundante de los glóbulos blancos: más de la mitad.",
    why: "Su predominio refleja su papel de primera línea contra bacterias; una neutrofilia orienta a infección bacteriana.",
    trap: "El linfocito es el segundo; el basófilo es el más escaso, no el más abundante.",
    mechanism:
      "En el adulto, los leucocitos de la sangre periférica son neutrófilos (60–70%), linfocitos (20–30%), monocitos (5–10%), eosinófilos (1–4%) y basófilos (menos del 1%). El neutrófilo maduro tiene núcleo multilobulado y sale rápido hacia los tejidos infectados por diapédesis. Las cifras cambian con la edad: en el niño pequeño, el linfocito puede superar al neutrófilo de forma fisiológica.",
    whyNot:
      "El linfocito es el segundo en frecuencia y el basófilo el menos frecuente: ninguno supera al neutrófilo en el adulto. El eosinófilo tampoco: sube en alergias y parasitosis, pero su proporción normal es baja.",
    keyPoint:
      "Adulto: neutrófilo > linfocito > monocito > eosinófilo > basófilo.",
  },
  "san-q3": {
    simple:
      "El bazo es el filtro de la sangre: revisa cada glóbulo rojo y destruye los viejos.",
    why: "Por eso se agranda en anemias hemolíticas y por eso su extirpación aumenta el riesgo de infecciones por bacterias encapsuladas.",
    trap: "El timo es la escuela de linfocitos T y el ganglio filtra linfa, no sangre. El órgano que filtra sangre es el bazo.",
    mechanism:
      "El bazo recibe la sangre arterial: la pulpa blanca (PALS con linfocitos T y folículos B) la vigila inmunitariamente y la pulpa roja (cordones de Billroth y senos venosos) la filtra físicamente, atrapando eritrocitos rígidos o recubiertos de anticuerpos. Los macrófagos esplénicos destruyen los glóbulos rojos envejecidos, reciclan el hierro y eliminan bacterias encapsuladas no opsonizadas.",
    whyNot:
      "El timo es un órgano linfoide primario para la maduración de linfocitos T, sin función de filtración sanguínea. El ganglio linfático filtra linfa con sus senos, no sangre. La médula ósea produce células, no las destruye de esta forma.",
    keyPoint:
      "Bazo = filtro de la sangre y cementerio de eritrocitos viejos (pulpa roja).",
  },
  "san-q4": {
    simple:
      "La eritropoyetina (la orden de hacer más glóbulos rojos) la produce el riñón.",
    why: "Explica la anemia de la enfermedad renal crónica: sin riñón sano no hay EPO suficiente.",
    trap: "La médula ósea obedece a la EPO, pero no la fabrica. El hígado solo aporta una fracción menor en el adulto.",
    mechanism:
      "Las células intersticiales peritubulares de la corteza renal detectan la hipoxia tisular (vía HIF) y secretan eritropoyetina (EPO), que viaja a la médula ósea y estimula la diferenciación de proeritroblastos en eritrocitos. En el adulto, el riñón produce la gran mayoría; el hígado contribuye con una fracción menor (fue el productor principal en el feto).",
    whyNot:
      "El hígado aporta una fracción menor en el adulto, no la mayor parte. El bazo destruye eritrocitos viejos, no produce EPO. La médula ósea responde a la EPO produciendo eritrocitos, pero no es su fuente.",
    keyPoint:
      "EPO: hipoxia renal → riñón la produce → médula ósea hace eritrocitos.",
  },
  "san-q5": {
    simple:
      "Los anticuerpos los fabrican las células plasmáticas, que vienen de los linfocitos B.",
    why: "Entender de dónde salen los anticuerpos explica las inmunodeficiencias humorales y las vacunas.",
    trap: "El T citotóxico mata células y el macrófago devora microbios: ninguno secreta anticuerpos.",
    mechanism:
      "El linfocito B activado por antígeno (con ayuda de T CD4) se diferencia en célula plasmática: un gran productor de inmunoglobulinas (anticuerpos) con abundante RER y aparato de Golgi, que las secreta en masa hacia la sangre y las mucosas. Algunos descendientes quedan como linfocitos B de memoria para una respuesta futura más rápida.",
    whyNot:
      "El linfocito T citotóxico libera perforina y granzimas para destruir células infectadas, no produce anticuerpos. El neutrófilo fagocita y libera gránulos. El macrófago fagocita, presenta antígeno y secreta citocinas, pero no inmunoglobulinas.",
    keyPoint: "Anticuerpos = célula plasmática (linfocito B diferenciado).",
  },
  "san-q6": {
    simple:
      "Si una madre Rh negativa y un bebé Rh positivo se mezclan sus sangres, ella crea anti-D, y eso ataca a futuros bebés Rh positivos.",
    why: "Por eso se aplica inmunoglobulina anti-D a la madre Rh negativa: neutraliza la sensibilización.",
    trap: "Anti-A y anti-B son del sistema ABO, no los que causan la enfermedad hemolítica por Rh.",
    mechanism:
      "El antígeno Rh principal es el ag D de los eritrocitos. Una madre D-negativa expuesta a sangre D-positiva (parto, hemorragia transplacentaria) produce IgG anti-D que cruzan la placenta, hemolizan los eritrocitos del feto D-positivo (anemia, ictericia, hidropesía) en el embarazo siguiente. La profilaxis con inmunoglobulina anti-D evita la formación de esos anticuerpos.",
    whyNot:
      "Anti-A y anti-B pertenecen al sistema ABO y explican otras incompatibilidades, no la enfermedad hemolítica por Rh. Anti-M es del sistema MNS y rara vez causa hemólisis grave del neonato. La responsable clásica del Rh es la anti-D.",
    keyPoint:
      "Rh negativo + sangrado con Rh positivo → anti-D → hemólisis del próximo bebé. Se previene con Ig anti-D.",
  },
  "san-q7": {
    mechanism:
      "El reticulocito es el eritrocito inmaduro que ya expulsó el núcleo pero conserva restos de ARN y ribosomas durante 24–48 h; con tinciones supravitales (azul de cresilo) se ven como una red. Representa normalmente 0.5–1.5% de los eritrocitos; un aumento indica respuesta medular acelerada (hemorragia reciente, hemólisis, tratamiento con hierro o EPO), mientras que un valor bajo en anemia apunta a fallo de producción medular.",
    whyNot:
      "El normoblasto aún tiene núcleo: es un estadio previo. El megacariocito es el progenitor gigante de las plaquetas en la médula. El eritroblasto basófilo es también un precursor nucleado. Solo el reticulocito es anucleado con ribosomas residuales.",
    keyPoint:
      "Reticulocito = eritrocito sin núcleo con ribosomas; si sube, la médula está respondiendo.",
  },
  "san-q8": {
    mechanism:
      "La vitamina K es cofactor de la γ-carboxilasa del hígado que carboxila los residuos de glutamato de los factores II (protrombina), VII, IX, X y de las proteínas anticoagulantes C y S. Solo la forma carboxilada puede unir calcio y fosfolípidos de la membrana plaquetaria para participar en la cascada. La warfarina inhibe la vitamina K epóxido reductasa, agotando la forma reducida y prolongando el TP/INR.",
    whyNot:
      "La vitamina C es cofactor de la hidroxilación del colágeno (escorbuto) y de la síntesis de carnitina y catecolaminas. El folato participa en la síntesis de ADN (anemia megaloblástica). La tiamina es esencial en el metabolismo de la glucosa (beriberi, Wernicke). Ninguna carboxila los factores de la coagulación.",
    keyPoint:
      "Vitamina K carboxila a II, VII, IX y X (más C y S): la warfarina la bloquea.",
  },
  "san-q9": {
    mechanism:
      "El linfocito T citotóxico CD8+ reconoce péptidos endógenos (de proteínas citoplasmáticas o virales, o tumorales) presentados en MHC clase I, que casi todas las células nucleadas expresan; entonces actúa como vigilante de lo que se produce dentro de cada célula. El correceptor CD8 se une al dominio α3 del MHC-I y el complejo CD3 transduce la señal del TCR. Tras reconocerlo, libera perforina y granzimas que inducen apoptosis del blanco.",
    whyNot:
      "El MHC clase II lo reconocen los T CD4+ (helpers) en células presentadoras profesionales, no el CD8. CD4 es el correceptor del helper, no la molécula presentadora. CD3 es el transductor de la señal del TCR, tampoco presenta el antígeno al complejo.",
    keyPoint:
      "CD8 × MHC I (×1=8): el citotóxico vigila lo que pasa dentro de cada célula.",
  },
  "san-q10": {
    mechanism:
      "La opsonización marca al microbio para que el fagocito lo reconozca y lo engulla con eficacia: la IgG recubre al patógeno y se une a receptores Fcγ del neutrófilo y del macrófago, y el C3b del complemento se une a receptores CR1 y CR3. Ambas opsoninas actúan juntas. Las bacterias encapsuladas (neumococo, Haemophilus) dependen de la opsonización: los asplénicos y los que carecen de complemento sucumben a ellas.",
    whyNot:
      "La IgM aglutina y activa el complemento clásico, pero por sí sola no es la opsonina clásica: su acción se vuelve opsonina a través del C3b que genera. La histamina y los leucotrienos son mediadores inflamatorios que dilatan vasos, no marcan microbios. Las selectinas e integrinas median la adhesión del leucocito al endotelio, no el reconocimiento final del blanco.",
    keyPoint:
      "Opsoninas = IgG (receptor Fc) + C3b (receptor del complemento): el fagocito se los come.",
  },
  "san-q11": {
    mechanism:
      "El conducto torácico es el gran colector linfático: drena ambos miembros inferiores, abdomen, pelvis, hemitórax izquierdo, brazo izquierdo y hemicabeza/hemicuello izquierdo, y desemboca en el ángulo yugulosubclavio izquierdo. El conducto linfático derecho (el arroyo pequeño) solo drena el cuadrante superior derecho (hemitórax, brazo, cuello y cabeza derechas) hacia el ángulo yugulosubclavio derecho. Ese detalle explica las metástasis digestivas al ganglio supraclavicular izquierdo (Virchow) y el quilotórax cuando se lesiona el torácico.",
    whyNot:
      "El conducto linfático derecho drena solo el cuadrante superior derecho, no las piernas ni el abdomen. La vena ácigos es una vena torácica que recoge sangre de la pared, no un conducto linfático. El «seno esplénico» no es un conducto linfático: forma parte de la pulpa roja del bazo.",
    keyPoint:
      "Conducto torácico: drena 3/4 del cuerpo (todo abajo + izquierda arriba) al ángulo yugulosubclavio izquierdo.",
  },
  "san-q12": {
    mechanism:
      "La pulpa blanca es el tejido inmunitario del bazo: la vaina linfática periarterial (PALS) de linfocitos T alrededor de la arteriola central y los folículos B que la interrumpen. La pulpa roja es la parte filtradora: sinusoides venosos y cordones de Billroth con macrófagos que eliminan eritrocitos envejecidos y bacterias. Ambas están separadas por la zona marginal, donde se concentran macrófagos y linfocitos B de transición.",
    whyNot:
      "La pulpa roja contiene los sinusoides y macrófagos que destruyen eritrocitos, no los linfocitos organizados. El seno esplénico es parte de la pulpa roja. La cápsula fibrosa es solo el estuche externo con trabéculas: no es la región linfoide periarterial.",
    keyPoint:
      "Pulpa blanca = linfocitos alrededor de la arteriola (inmunidad). Pulpa roja = sangre y macrófagos (filtro).",
  },
  "san-q13": {
    mechanism:
      "La ferritina baja con VCM bajo (microcitosis) identifica anemia ferropénica: sin hierro suficiente no se sintetiza el hemo, los eritrocitos salen pequeños e hipocrómicos, y la médula responde con RDW alto. Causas típicas: sangrado menstrual o digestivo crónico, baja ingesta o malabsorción. La anemia de enfermedad crónica también es microcítica, pero con ferritina normal o alta (hierro atrapado); la talasemia también microcitiza pero con ferritina normal y muchos eritrocitos para el grado de anemia.",
    whyNot:
      "La megaloblástica por B12 es macrocítica (VCM alto), no microcítica. La hemolítica autoinmune es normocítica con reticulocitos y bilirrubina indirecta altos. La aplasia medular da pancitopenia con reticulocitos bajos. Solo la ferropenia explica VCM bajo más ferritina baja.",
    keyPoint:
      "VCM bajo + ferritina baja = ferropenia. Un adulto con ella necesita buscar sangrado digestivo.",
  },
  "san-q14": {
    mechanism:
      "El tiempo de protrombina (TP) mide el tiempo hasta la formación de fibrina cuando la coagulación se inicia por el factor tisular (III) más el factor VII: explora la vía extrínseca y luego la común (X, V, II, I). Se expresa como INR para monitorizar la warfarina, que bloquea los factores dependientes de vitamina K. El TPTa, activando por contacto, explora la intrínseca y la común: sirve para vigilar la heparina no fraccionada y para descartar hemofilia.",
    whyNot:
      "No mide solo la intrínseca: esa la mide el TPTa. Tampoco mide solo la común: arranca desde la extrínseca (factor tisular más VII) antes de llegar a la común. Y no evalúa la fibrinólisis, que es el proceso destructor del coágulo (dímero D, plasmina).",
    keyPoint:
      "TP = vía extrínseca + común (monitoriza warfarina). TPTa = intrínseca + común (heparina).",
  },
  "san-q15": {
    mechanism:
      "En la púrpura trombocitopénica inmune, autoanticuerpos contra proteínas plaquetarias (a menudo tras una infección viral) marcan a las plaquetas para su destrucción por los macrófagos esplénicos: trombocitopenia aislada (a veces menos de 20 000/µL), con serie blanca y roja normales, coagulación normal (el TP/TPTa no dependen de plaquetas) y buen estado general, con petequias y hematomas. La mayoría de los niños se recupera sin tratamiento; se trata con corticoide o inmunoglobulina si hay sangrado importante.",
    whyNot:
      "La CID consome plaquetas y factores: TP y TPTa alargados, fibrinógeno bajo y paciente grave, no este cuadro estable. La hemofilia A da hemartrosis profundas con plaquetas normales y TPTa alargado. El von Willebrand también tiene plaquetas normales con TP normal y TPTa variable. La trombocitopenia aislada con coagulación normal es la clave.",
    keyPoint:
      "Niño con petequias, solo plaquetas bajas y coagulación normal = PTI.",
  },
  "san-q16": {
    mechanism:
      "La célula dendrítica captura el antígeno en los tejidos periféricos, migra por los linfáticos al ganglio, madura y presenta el péptido en MHC I y II con coestimulación (CD80/CD86) y citocinas: es la única que activa de forma potente a linfocitos T vírgenes (la «maestra» que lleva la muestra). Los macrófagos y los linfocitos B también presentan antígeno, pero a T efectores ya diferenciados. Por eso las vacunas buscan estimularlas para dejar memoria.",
    whyNot:
      "El neutrófilo fagocita pero no presenta antígeno eficazmente (es un efector corto). El eritrocito no tiene núcleo ni MHC. La plaqueta es un fragmento celular que coagula, no presenta antígeno.",
    keyPoint:
      "Dendrítica = la presentadora que enseña al T virgen (con MHC I/II y coestimulación).",
  },
  "h-q17_1": {
    mechanism:
      "Al centrifugar sangre anticoagulada se separan tres fases: arriba el plasma (~55%), en medio la cubierta tromboleucocítica (menos del 1%, con leucocitos y plaquetas) y abajo los eritrocitos (~45% del volumen = hematocrito). El hematocrito normal va de 39–50% en el hombre a 35–45% en la mujer (los andrógenos estimulan la eritropoyesis). El plasma contiene agua, proteínas (albúmina, globulinas, fibrinógeno), electrolitos y nutrientes.",
    whyNot:
      "El hematocrito no es el porcentaje de plasma (~55%): es el de eritrocitos. La cubierta tromboleucocítica es menor del 1% y contiene leucocitos y plaquetas, no solo albúmina (la albúmina está disuelta en el plasma). No mide fibrinógeno: mide volumen ocupado por células. Y no es suero coagulado: la sangre está anticoagulada y separada por densidad.",
    keyPoint:
      "Hematocrito ≈ 45% (H 39–50, M 35–45); plasma 55%; cubierta blanca <1%.",
  },
  "h-q17_2": {
    mechanism:
      "El eritrocito mide ~7.8 µm de diámetro (2.6 µm en el borde y 0.8 µm en el centro): el disco bicóncavo maximiza la relación superficie/volumen para el intercambio de O2 y CO2, le permite plegarse y pasar capilares de 3–4 µm y sinusoides esplénicos durante sus 120 días de vida, y no tiene núcleo ni organelos, por lo que dedica todo su citoplasma a la hemoglobina. Sin mitocondrias, obtiene ATP solo por glucólisis anaerobia: no consume el oxígeno que transporta.",
    whyNot:
      "Mide ~7.8 µm, no 20 µm (eso corresponde a un leucocito grande), no tiene mitocondrias y vive 120 días, no 10. Su forma es flexible, no rígida esférica: justamente así atraviesa sinusoides. Y no tiene núcleo trilobulado: eso es un neutrófilo.",
    keyPoint:
      "Disco bicóncavo de 7.8 µm: máxima superficie de intercambio y máxima deformabilidad.",
  },
  "h-q17_3": {
    mechanism:
      "La proteína banda 3 (intercambiador de aniones) es la proteína transmembrana más abundante del eritrocito: intercambia Cl-/HCO3- para transportar CO2, fija la hemoglobina cercana a la membrana y se une a la anquirina, que la ancla a la red de espectrina-actina del citoesqueleto. Esa red da flexibilidad y forma bicóncava. La glucoforina C también contribuye a fijar la membrana al citoesqueleto.",
    whyNot:
      "La espectrina es una proteína periférica del citoesqueleto interno, no transmembrana (la pregunta pide la transmembrana más abundante). La tropomiosina regula el músculo. La claudina-1 forma uniones estrechas epiteliales. La osteocalcina es una proteína de la matriz ósea. Ninguna cumple ese papel en el eritrocito.",
    keyPoint:
      "Banda 3: la transmembrana más abundante, anclada por anquirina a la espectrina.",
  },
  "h-q17_4": {
    mechanism:
      "El neutrófilo es el leucocito más abundante (48.6–66.7%): núcleo multilobulado de 3–5 lóbulos unidos por filamentos finos y gránulos azurófilos (lisosomas), específicos y terciarios. Es la primera línea contra bacterias: diapédesis vía selectinas e integrinas, quimiotaxis, fagocitosis y estallido oxidativo con mieloperoxidasa. Los linfocitos son el segundo (25.7–27.6%) y los basófilos el grupo menos frecuente (0–0.3%).",
    whyNot:
      "El basófilo es el menos frecuente, no el más. El eosinófilo (1.4–4.8%) tiene núcleo bilobulado y gránulos naranja: es minoritario. El monocito (~8.6%) es grande con núcleo arriñonado, también minoritario.",
    keyPoint: "Neutrófilo: el más abundante (48–67%), núcleo de 3–5 lóbulos.",
  },
  "h-q17_5": {
    mechanism:
      "En la granulopoyesis, el mieloblasto es la célula inicial; el promielocito sintetiza en primer lugar los gránulos azurófilos (primarios, lisosomas con mieloperoxidasa y defensinas); el mielocito es el primer estadio en producir gránulos específicos (secundarios), que definen el linaje (neutrófilo, eosinófilo o basófilo). Después vienen el metamielocito, el cayado/banda y el granulocito maduro. Así se puede identificar el linaje al microscopio desde el mielocito.",
    whyNot:
      "Invertir el orden (mieloblasto con específicos y cayado con azurófilos) contradice la maduración. El metamielocito ya tiene ambos tipos de gránulos, y el eritroblasto pertenece a la línea roja, no a la granulopoyesis. El megacariocito produce plaquetas y el reticulocito es eritroide: ninguna es un estadio de granulocito.",
    keyPoint:
      "Promielocito = azurófilos; mielocito = específicos (aquí se define el linaje).",
  },
  "h-q17_6": {
    mechanism:
      "Las plaquetas son fragmentos citoplasmáticos anucleados del megacariocito, una célula gigante poliploide (hasta 64N) de la médula ósea que duplica su ADN sin dividirse y desprende porciones de citoplasma membranoso. Viven ~10 días, tienen gránulos α, δ y λ con factores de coagulación y sustancias vasoconstrictoras, y forman el tapón hemostático primario con la adhesión al colágeno (vía von Willebrand-GP Ib) y la agregación (GP IIb/IIIa con fibrinógeno).",
    whyNot:
      "El normoblasto ortocromático es un precursor eritroide: sus descendientes son eritrocitos que viven 120 días, no plaquetas. El monocito se convierte en macrófago y vive horas en sangre. El mastocito reside en tejidos y vive meses: no genera plaquetas.",
    keyPoint: "Plaquetas: pedazos del megacariocito, ~10 días de vida.",
  },
  "h-q17_7": {
    mechanism:
      "En un frotis con Wright/Giemsa se distinguen por núcleo y gránulos: el neutrófilo tiene núcleo multilobulado (3–5 lóbulos) con gránulos finos rosados; el eosinófilo, núcleo bilobulado («audífonos») con gruesos gránulos rojo-naranja; el linfocito, núcleo redondo oscuro que ocupa casi toda la célula con escaso anillo de citoplasma azul. Estos patrones guían el diagnóstico de neutrofilia (infección bacteriana), eosinofilia (alergia, parásitos) o linfocitosis (infección viral).",
    whyNot:
      "El linfocito no tiene 5 lóbulos: eso es un neutrófilo. Los gránulos rojo-naranja gigantes son del eosinófilo, no del neutrófilo. El eosinófilo sí tiene núcleo y mide más que una plaqueta (3 µm). Y los leucocitos no comparten la misma forma nuclear: justamente la forma los distingue.",
    keyPoint:
      "Neutrófilo 3–5 lóbulos · eosinófilo 2 lóbulos naranja · linfocito bola morada casi sin citoplasma.",
  },
  "h-q17_8": {
    mechanism:
      "El monocito es el leucocito más grande del frotis (12–20 µm): citoplasma gris-azulado sin gránulos específicos y núcleo grande arriñonado o en herradura. Sale a los tejidos y se convierte en macrófago (Kupffer hepático, microglía, osteoclastos, macrófagos alveolares). El basófilo es pequeño, con núcleo bilobulado (aunque casi no se ve) tapado por gránulos gruesos azul-morado oscuro ricos en histamina, heparina y leucotrienos, mediadores de alergia análogos a los del mastocito tisular.",
    whyNot:
      "El monocito no tiene 5 lóbulos ni gránulos rojo brillante: eso es un neutrófilo o un eosinófilo. El basófilo no es un disco bicóncavo anucleado: eso es el eritrocito. Y ambos tienen núcleo en sangre periférica (solo el eritrocito maduro y la plaqueta carecen de él).",
    keyPoint:
      "Monocito: grande, limpio, núcleo en frijol. Basófilo: bolitas oscuras que tapan el núcleo.",
  },
  "h-q17_9": {
    mechanism:
      "El normoblasto expulsa el núcleo y se convierte en reticulocito: conserva ribosomas y restos de ARN durante 24–48 h, que con tinción supravital (azul de cresilo brillante) precipitan en forma de red. Normalmente son 0.5–1.5% de los eritrocitos. Si aumentan, la médula está respondiendo rápido (hemorragia, hemólisis, tratamiento con hierro/EPO). Si están bajos en una anemia, sugiere fallo de producción medular. Permiten separar anemias de producción de anemias de destrucción o pérdida.",
    whyNot:
      "Un neutrófilo con 6 lóbulos no es un reticulocito (y sugiere anemia megaloblástica). Un megacariocito no circula: vive en la médula y produce plaquetas. Un linfocito T madurado en el timo pertenece a la línea linfática: el reticulocito es de la línea eritroide.",
    keyPoint:
      "Reticulocito = eritrocito adolescente con ARN residual: alto = médula respondiendo.",
  },
  "h-q17_10": {
    mechanism:
      "El eosinófilo tiene núcleo bilobulado («alforja» o gafas) y gránulos grandes rojo-naranja con proteína básica mayor (TMB), neurotoxina derivada del eosinófilo, peroxidasa e histaminasa. Contra helmintos, que son demasiado grandes para fagocitar, se adhiere a su superficie y descarga sus gránulos tóxicos; en la alergia modula la inflamación degradando histamina. Su cuenta normal es baja (1.4–4.8%) y sube en parasitosis y atopias.",
    whyNot:
      "El núcleo multilobulado de 3–5 lóbulos con gránulos invisibles y fagocitosis bacteriana describe al neutrófilo. El núcleo arriñonado sin gránulos que se vuelve macrófago tisular es el monocito. Los gránulos azul oscuro que tapan el núcleo son del basófilo (que no secreta IgG, sino histamina y heparina).",
    keyPoint:
      "Eosinófilo = 2 lóbulos + gránulos naranja: antiparásitos y alergias.",
  },
  "h-q17_11": {
    mechanism:
      "Durante su maduración el eritrocito expulsa el núcleo y pierde mitocondrias y ribosomas: queda una bolsa de hemoglobina. Sin mitocondrias no hace fosforilación oxidativa: obtiene ATP solo por glucólisis anaerobia (vía Embden-Meyerhof) para sostener su bomba Na+/K+ y mantener la deformabilidad, y por la vía de la metahemoglobina reductasa conserva el hierro en su forma funcional Fe2+. Así no consume el oxígeno que transporta y no lo roba a los tejidos.",
    whyNot:
      "No obtiene ATP de la hemoglobina oxidando hierro a Fe3+: esa oxidación (metahemoglobinemia) es justamente lo que hay que evitar. No tiene peroxisomas para fosforilación oxidativa (ni peroxisomas ni mitocondrias). Y no absorbe ATP del plasma por canales ENaC: los ENaC son canales epiteliales de sodio que no transportan ATP.",
    keyPoint:
      "Sin mitocondrias, el eritrocito usa solo glucólisis anaerobia: no consume el O2 que lleva.",
  },
  "h-q17_12": {
    trap: "Es un defecto de la membrana del eritrocito, no del núcleo: los esferocitos siguen siendo anucleados, solo rígidos y frágiles.",
    mechanism:
      "La red de espectrina-actina anclada por anquirina (a la banda 3) da al eritrocito su forma bicóncava y su flexibilidad para pasar capilares de 3–4 µm y hendiduras esplénicas de menos de 1 µm. Con el defecto, la membrana pierde superficie y el eritrocito se hace esférico y rígido: no deforma y el bazo lo atrapa en los cordones y lo destruye (hemólisis extravascular), con anemia, ictericia y esplenomegalia. La esplenectomía puede mejorar la anemia, a costa de mayor riesgo infeccioso.",
    whyNot:
      "El eritrocito no desarrolla núcleos segmentados: sigue anucleado. No se bloquea la síntesis de eritropoyetina en el corazón (el corazón no la produce: la produce el riñón). Y no aumenta la deformabilidad: al contrario, la pierde por completo.",
    keyPoint:
      "Esferocitosis: sin espectrina/anquirina → esfera rígida → hemólisis esplénica.",
  },
  "h-q17_13": {
    mechanism:
      "Cuando cae el oxígeno entregado a los tejidos renales, el factor inducible por hipoxia (HIF-1) aumenta y activa el gen de la EPO en las células intersticiales peritubulares de la corteza renal (con un aporte menor hepático en el adulto). La EPO llega a la médula ósea y estimula la proliferación y diferenciación de proeritroblastos en eritrocitos, aumentando la masa eritroide en días. Por eso la enfermedad renal crónica produce anemia normocítica arregenerativa, que responde a EPO recombinante.",
    whyNot:
      "La hipercapnia no estimula la EPO, y los megacariocitos del timo no existen (están en la médula y producen plaquetas). El exceso de hierro no estimula la EPO: el hierro depende de la EPO para su disponibilidad. La alcalosis y las plaquetas circulantes no regulan la eritropoyesis: el estímulo fisiológico es la hipoxia tisular renal.",
    keyPoint:
      "Hipoxia renal → HIF-1 → EPO (corteza renal) → médula ósea produce eritrocitos.",
  },
  "h-q16_1": {
    mechanism:
      "El folículo secundario se forma tras la estimulación antigénica: el centro germinativo claro contiene linfocitos B activados (centroblastos y centrocitos) que proliferan, mutan y seleccionan su afinidad por el antígeno (maduración de afinidad) y generan células plasmáticas y B de memoria. La zona del manto o corona, oscura, rodea al centro con linfocitos B pequeños en reposo. Así el folículo primario homogéneo se transforma en secundario tras «encontrarse» con el agente.",
    whyNot:
      "El centro germinativo no contiene eritrocitos ni megacariocitos: esos son de la médula ósea y de la pulpa roja. La zona del manto no está formada por corpúsculos de Hassall (exclusivos de la médula tímica). Y los folículos secundarios existen en órganos linfoides secundarios (ganglio, bazo, MALT), no en la médula ósea.",
    keyPoint:
      "Centro germinativo claro = B proliferando; manto oscuro = B en reposo alrededor.",
  },
  "h-q16_2": {
    mechanism:
      "El timo es un órgano linfoide primario donde los linfocitos T inmaduros (timocitos) maduran y son seleccionados: la selección positiva en la corteza los hace aptos para reconocer MHC propio, y la negativa en la médula elimina los autorreactivos (bajo la acción de las células epiteliorreticulares y de los corpúsculos de Hassall). Alcanza su máximo antes de la pubertad y después involuciona, siendo sustituido progresivamente por tejido adiposo, aunque nunca desaparece del todo.",
    whyNot:
      "No madura linfocitos B (eso ocurre en la médula ósea) ni aumenta con la edad: involuciona. No filtra sangre ni destruye eritrocitos (eso es el bazo). No produce plaquetas ni eritropoyetina (megacariocitos en médula ósea y EPO renal).",
    keyPoint:
      "Timo: escuela de linfocitos T que involuciona tras la pubertad (se vuelve grasa).",
  },
  "h-q16_3": {
    mechanism:
      "Los corpúsculos de Hassall son estructuras concéntricas eosinófilas exclusivas de la médula tímica: se originan por la coalescencia de células epiteliales reticulares tipo VI aplanadas que producen queratina y citocinas (como TSLP), relevantes para la maduración de linfocitos T reguladores. Ver remolinos rosados «en cebolla» en el timo es la huella diagnóstica de su médula.",
    whyNot:
      "El folículo esplénico de Malpighi es de células B y está en el bazo, no en el timo. Las vénulas de endotelio alto están en ganglio y paracorteza. La cripta amigdalina corresponde a la amígdala palatina con epitelio escamoso. Ninguna de esas estructuras forma remolinos queratinizados concéntricos.",
    keyPoint:
      "Corpúsculo de Hassall = remolino eosinófilo exclusivo de la médula tímica (epiteliales tipo VI).",
  },
  "h-q16_4": {
    mechanism:
      "El ganglio linfático filtra la linfa: la corteza superficial alberga nódulos de linfocitos B y la paracorteza profunda es la zona timodependiente, rica en linfocitos T, donde se ubican las vénulas de endotelio alto (HEV). Por esas vénulas los linfocitos circulantes salen de la sangre hacia el ganglio gracias a adresinas como la L-selectina y el CCR7. La médula contiene cordones y senos con células plasmáticas y macrófagos que devuelven la linfa al eferente.",
    whyNot:
      "Los senos subcapsulares predominan en neutrófilos del filtrado, no alojan a los linfocitos T de tránsito. La pulpa roja con células plasmáticas es del bazo. La cápsula fibrosa con adipocitos es el estuche externo, no una zona funcional linfoide.",
    keyPoint:
      "HEV y linfocitos T → paracorteza (zona timodependiente). Folículos B → corteza.",
  },
  "h-q16_5": {
    mechanism:
      "El bazo filtra la sangre: la pulpa blanca es el tejido inmunitario, con la vaina linfática periarterial (PALS) de linfocitos T alrededor de la arteria central más los nódulos esplénicos de linfocitos B; la pulpa roja es el filtro mecánico con senos venosos y cordones esplénicos de Billroth, donde los macrófagos destruyen eritrocitos senescentes. A diferencia del ganglio, no tiene vasos linfáticos aferentes: está interpuesto directamente en la circulación sanguínea.",
    whyNot:
      "Los cordones medulares y senos linfáticos son de ganglio linfático, y los corpúsculos de Hassall del timo: no son bazo. Las criptas amigdalinas y placas de Peyer son del MALT intestinal, no de pulpa blanca/roja. Las trabéculas musculares y la cápsula adiposa no integran las pulpas funcionales.",
    keyPoint:
      "Pulpa blanca = PALS + nódulos (inmunidad). Pulpa roja = senos + cordones Billroth (filtro).",
  },
  "h-q16_6": {
    mechanism:
      "Cada amígdala conserva el epitelio de su región: la palatina, en la orofaringe donde pasa comida, tiene epitelio plano estratificado no queratinizado con 10–12 criptas profundas que aumentan la superficie de muestreo sobre los folículos B. La faríngea (adenoides), en la nasofaringe respiratoria, tiene epitelio cilíndrico ciliado seudoestratificado con pliegues en lugar de criptas. Esa diferencia refleja su entorno: fricción de alimentos frente a aire filtrado.",
    whyNot:
      "La palatina no es cilíndrico simple ni la faríngea queratinizada. Ninguna es urotelio: eso es vía urinaria. El mesotelio y el endotelio fenestrado son otras capas: no recubren amígdalas.",
    keyPoint:
      "Palatina (orofaringe) = plano estratificado con criptas. Faríngea (nasofaringe) = respiratorio con pliegues.",
  },
  "h-q16_7": {
    mechanism:
      "Cada órgano linfoide tiene una arquitectura firma: el timo muestra remolinos eosinófilos queratinizados concéntricos (corpúsculos de Hassall) en su médula y no recibe linfa ni forma folículos B; el ganglio linfático muestra cápsula con seno subcapsular, corteza con folículos B con centro germinativo y paracorteza T. Reconocer la arquitectura taller permite identificar el órgano en una micrografía de inmediato.",
    whyNot:
      "El bazo izquierdo mostraría pulpa roja con senos y arteriola central, no remolinos de queratina, y a la derecha no hay timo sino ganglio. La amígdala palatina tiene criptas epiteliales y la médula ósea está llena de precursores hematopoyéticos: no corresponden a la imagen. Las placas de Peyer son intestinales con folículos bajo epitelio con caliciformes.",
    keyPoint: "Hassall = timo. Seno subcapsular + folículos B = ganglio.",
  },
  "h-q16_8": {
    mechanism:
      "El bazo no tiene corteza y médula: sobre un fondo rojizo de sangre (pulpa roja: senos venosos y cordones de Billroth con eritrocitos y macrófagos) destacan islas muy basófilas y moradas de linfocitos (pulpa blanca), atravesadas por una arteriola central (exéntrica según el plano de corte). La zona marginal, entre ambas, concentra macrófagos y linfocitos B de transición. El pigmento oscuro de la pulpa roja corresponde a eritrocitos y a hemosiderina de los macrófagos.",
    whyNot:
      "La pulpa blanca no es tejido adiposo amarillo ni la roja cartílago hialino. El bazo no tiene corteza con seno subcapsular ni médula con Hassall: esa descripción es la del ganglio y el timo. Y la pulpa blanca sí tiene vasos: la arteriola central es su eje.",
    keyPoint:
      "Bazo: islas moradas con arteriola (blanca) sobre fondo rojo sanguíneo (roja).",
  },
  "h-q16_9": {
    mechanism:
      "La amígdala palatina no está encapsulada como el ganglio: su cara luminal tiene epitelio plano estratificado no queratinizado que se invagina en criptas profundas rodeadas de nódulos linfoides B, sin seno subcapsular ni vasos linfáticos aferentes. El ganglio sí tiene cápsula fibrosa, seno subcapsular debajo de la cápsula y vasos aferentes que le llevan la linfa. La histología de la superficie (criptas epiteliales gigantes frente a seno subcapsular) es la clave. Las criptas amplían la superficie de muestreo de microbios en la garganta.",
    whyNot:
      "El ganglio, no la amígdala, tiene la cápsula completa con seno subcapsular y aferentes. La amígdala no tiene médula con corpúsculos de Hassall (eso es el timo). Y el ganglio no está recubierto por epitelio respiratorio: su linfa lo baña desde el seno, no un epitelio luminal.",
    keyPoint:
      "Amígdala: criptas epiteliales planas sin seno. Ganglio: cápsula + seno subcapsular + aferentes.",
  },
  "h-q16_10": {
    mechanism:
      "La linfa entra por los vasos aferentes en el seno subcapsular, pasa a los senos trabeculares y luego a los medulares, donde los macrófagos atrapan antígenos, y sale por el vaso eferente en el hilio: un filtro lento en cascada. En el parénquima, la corteza superficial organiza linfocitos B en folículos y la paracorteza, dependiente del timo, aloja linfocitos T y las vénulas de endotelio alto que permiten su entrada desde la sangre.",
    whyNot:
      "La linfa no entra por el hilio ni sale por la cápsula: entra por los aferentes capsulares y sale por el hilio. La corteza superficial es de linfocitos B, no T (y la paracorteza no tiene eritrocitos: eso es pulpa roja esplénica). El bazo no tiene aferentes linfáticos. Las HEV son puerta de entrada de linfocitos, no de salida hacia corpúsculos de Hassall (que son del timo).",
    keyPoint:
      "Linfa: aferentes → subcapsular → trabeculares → medulares → hilio. B afuera, T en paracorteza.",
  },
  "h-q16_11": {
    mechanism:
      "La pulpa blanca (agregados linfoides basófilos centrados por una arteriola central, en H&E) monta la respuesta inmune contra antígenos que llegan por sangre: PALS de linfocitos T y folículos B. La pulpa roja (cordones de Billroth y sinusoides esplénicos ricos en eritrocitos) hace hemocateresis: los macrófagos eliminan glóbulos rojos senescentes y reciclan el hierro. El bazo es el único órgano linfoide interpuesto directamente en la circulación sanguínea, sin vasos linfáticos aferentes.",
    whyNot:
      "Los corpúsculos de Hassall para madurar T vírgenes son del timo, no del bazo. Las HEV que filtran linfa están en ganglios: el bazo filtra sangre. Las acumulaciones de tejido adiposo unilocular sin vasos no corresponden a pulpa blanca (tejido linfoide).",
    keyPoint:
      "Pulpa blanca = inmunidad contra la sangre. Pulpa roja = hemocateresis (recicla eritrocitos).",
  },
  "h-q16_12": {
    mechanism:
      "El timo es un órgano linfoide primario: allí los timocitos (linfocitos T inmaduros) sufren selección positiva (reconocen el MHC propio) y negativa (se eliminan los autorreactivos) sin encontrarse con antígenos circulantes: por eso no forma centros germinativos, que requieren linfocitos B activados por antígeno en órganos secundarios. La barrera hematotímica, formada por el endotelio de capilares con uniones estrechas y las células epiteliorreticulares tipo I y III, aísla el microambiente de la médula y la corteza para que la maduración ocurra sin interferencias inmunitarias.",
    whyNot:
      "El timo no produce eritrocitos fetales ni plaquetas (eso es médula ósea). Sí tiene células epiteliorreticulares y capilares: la barrera es justamente de ellas. Y no secreta IgE al conducto torácico: no fabrica anticuerpos, madura linfocitos T.",
    keyPoint:
      "Timo: educación de linfocitos T sin antígenos externos → sin centros germinativos, con barrera hematotímica.",
  },
  "h-q16_13": {
    mechanism:
      "La arteriola central rodeada por la PALS (vaina de linfocitos T) y la pulpa roja con sinusoides y cordones de Billroth identifican al bazo, el filtro sanguíneo del sistema linfoide. Tras la esplenectomía se pierde la filtración de complejos inmunes y la opsonización temprana de bacterias encapsuladas, y aumenta el riesgo de infecciones graves y fulminantes por Streptococcus pneumoniae, Haemophilus influenzae y Neisseria meningitidis (riesgo máximo en niños, con necesidad de vacunación previa y profilaxis). También puede aparecer trombocitosis reactiva.",
    whyNot:
      "El ganglio linfático no produce linfa (los vasos linfáticos recogen líquido, el ganglio solo la filtra) y su extirpación no la detiene. La amígdala palatina no controla la deglución voluntaria (eso es muscular). El timo no contiene médula ósea roja: involuciona en grasa tras la pubertad, no al extirparse.",
    keyPoint:
      "Bazo: PALS + pulpa roja. Sin bazo hay riesgo de sepsis por bacterias encapsuladas.",
  },
};
