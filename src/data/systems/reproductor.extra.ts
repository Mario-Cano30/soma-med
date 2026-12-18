import type { SystemExtra } from "./merge";

export const reproductorExtra: SystemExtra = {
  guide: {
    title: "Guía de estudio: sistema reproductor",
    what: "El sistema reproductor masculino y femenino produce gametos y hormonas sexuales, y en la mujer además sostiene el embarazo. Los testículos y los ovarios dependen del eje hipotálamo-hipófisis-gónada y responden a FSH y LH. Las vías genitales, las glándulas accesorias y los genitales externos maduran al gameto y permiten la fecundación. En la mujer, el ciclo ovárico y el endometrial se acoplan para recibir al embrión.",
    why: "Entender el eje hormonal explica la pubertad, la anticoncepción, la infertilidad y los tumores dependientes de hormonas. El ciclo menstrual es el marco temporal de la fecundación, la implantación y el embarazo ectópico. Muchas preguntas de examen integran anatomía pélvica, histología gonadal y endocrinología en un mismo caso clínico.",
    how: "La GnRH hipotalámica estimula la hipófisis para secretar FSH y LH; en el varón, la LH activa a las células de Leydig y la FSH, junto con las células de Sertoli, sostiene la espermatogénesis. En la mujer, la FSH recluta folículos, los estrógenos engrosan el endometrio y el pico de LH desencadena la ovulación; después, el cuerpo lúteo secreta progesterona y prepara el endometrio secretor. Si hay fecundación en la ampolla, el blastocisto se implanta y el trofoblasto secreta hCG para mantener el cuerpo lúteo. Más adelante la placenta asume la producción de progesterona, estrógenos y lactógeno placentario.",
    traps:
      "Confundir la célula de Sertoli con la de Leydig: la primera sostiene la espermatogénesis y forma la barrera hematotesticular, y la segunda produce testosterona bajo estímulo de LH. Creer que la fecundación ocurre en el útero o en el istmo, cuando en realidad ocurre en la ampolla de la trompa. Decir que la progesterona predomina en la fase folicular o que la ovulación la desencadena el pico de FSH, cuando predomina en la fase lútea y la desencadena el pico de LH. Olvidar que la hCG mantiene al cuerpo lúteo y que la placenta no mezcla la sangre materna con la fetal.",
    keyRule:
      "En el varón, la LH estimula a las células de Leydig para producir testosterona y la FSH actúa sobre las células de Sertoli para sostener la espermatogénesis. En la mujer, la FSH madura el folículo, el pico de LH produce la ovulación y el cuerpo lúteo, y la progesterona transforma el endometrio en secretor.",
    clinical:
      "El embarazo ectópico es la complicación más temida de una trompa dañada por salpingitis o cirugía; se implanta sobre todo en la ampolla y puede romperse con hemoperitoneo. Los virus del papiloma humano de alto riesgo, sobre todo los tipos 16 y 18, son la causa principal del cáncer cervicouterino, que se busca con citología y prueba viral. La hiperplasia prostática benigna crece en la zona transicional y obstruye la uretra prostática, mientras que el carcinoma suele nacer en la zona periférica.",
  },
  physiology:
    "En el varón, el hipotálamo secreta GnRH de forma pulsátil y estimula a la hipófisis anterior para liberar LH y FSH. La LH actúa sobre las células de Leydig del intersticio testicular y las hace secretar testosterona, mientras que la FSH, junto con la testosterona y las células de Sertoli, sostiene la espermatogénesis en los túbulos seminíferos. La espermatogonia se divide por mitosis para renovarse y por meiosis para formar espermatocitos primarios, y tras dos divisiones meióticas se obtienen espermátides haploides que se diferencian en espermatozoides. La testosterona mantiene el deseo sexual, la espermatogénesis y los caracteres sexuales secundarios, y su exceso frena la GnRH y la LH por retroalimentación negativa, mientras que la inhibina de las células de Sertoli frena la FSH. Los espermatozoides adquieren motilidad y maduran en el epidídimo; en la eyaculación, las vesículas seminales aportan fructosa y factores de coagulación, la próstata un líquido alcalino con antígeno prostático específico y las glándulas bulbouretrales moco lubricante.\n\nEn la mujer, la GnRH pulsátil sostiene la secreción de FSH y LH; la FSH recluta y madura folículos ováricos, cuyas células de la granulosa secretan estrógenos que engrosan el endometrio durante la fase proliferativa. Al madurar el folículo, los estrógenos alcanzan un umbral alto que vuelve positiva la retroalimentación y desencadena el pico de LH, el cual produce la ovulación unas 24 a 36 horas después y transforma el folículo en cuerpo lúteo. Durante la fase lútea, el cuerpo lúteo secreta progesterona y estrógenos: la progesterona vuelve secretoras y tortuosas las glándulas endometriales, prepara un endometrio receptivo y frena la LH y la FSH. Si en la ampolla de la trompa un espermatozoide fecunda al ovocito, el cigoto se divide y el blastocisto se implanta en el endometrio unos seis o siete días después. El trofoblasto secreta gonadotropina coriónica humana, que mantiene el cuerpo lúteo y su producción de progesterona hasta que la placenta madura y secreta además estrógenos, progesterona y lactógeno placentario, hormona que favorece el desarrollo mamario y el metabolismo materno sin que la sangre materna y la fetal se mezclen.",
  mnemonics: [
    {
      title: "Trayecto del espermatozoide",
      code: "«Tú Eres De Este Universo» (T-E-D-E-U)",
      detail:
        "Túbulo seminífero → Epidídimo → conducto Deferente → conducto Eyaculador → Uretra. Las vesículas seminales y la próstata son glándulas accesorias que aportan líquido, no vías de paso.",
    },
    {
      title: "Hormonas hipofisarias en la gónada",
      code: "FSH = Folículo y Sertoli · LH = Leydig y Lúteo (más ovulación)",
      detail:
        "En la mujer la FSH madura el folículo y la LH desencadena la ovulación y forma el cuerpo lúteo; en el varón la FSH actúa sobre las células de Sertoli y la LH sobre las células de Leydig, que producen testosterona.",
    },
    {
      title: "Fases del ciclo endometrial",
      code: "«Pro-Se-Men»: Proliferativa → Secretora → Menstrual",
      detail:
        "La proliferativa depende de estrógenos y reconstruye la capa funcional con glándulas rectas; la secretora depende de la progesterona del cuerpo lúteo y llena las glándulas de glucógeno; la menstrual ocurre cuando caen ambas hormonas y se desprende la capa funcional.",
    },
    {
      title: "Espermatogénesis en cifras",
      code: "1 · 2 · 4 · 4 (y 64–74 días)",
      detail:
        "Cada espermatocito primario da 2 espermatocitos secundarios y luego 4 espermátides, que se convierten en 4 espermatozoides; el proceso completo tarda unos 64 a 74 días y la maduración final ocurre en el epidídimo.",
    },
  ],
  anatomia: [
    {
      term: "Próstata: zonas, relaciones y conductos eyaculadores",
      essential:
        "La próstata es una glándula fibromuscular que rodea la uretra prostática por debajo del cuello vesical y por delante del recto; su cara posterior es palpable al tacto rectal.",
      detail:
        "Se describen una zona periférica (donde nace la mayoría de los carcinomas), una zona central que rodea los conductos eyaculadores, una zona transicional y periuretral (sede de la hiperplasia prostática benigna) y un estroma fibromuscular anterior. Los conductos eyaculadores, formados por el deferente y la vesícula seminal, la atraviesan y desembocan en el colículo seminal.",
      why: "La zona donde se origina cada enfermedad explica sus síntomas y su forma de detección: la hiperplasia comprime la uretra temprano y el carcinoma periférico crece alejado de ella.",
      how: "El tacto rectal palpa la cara posterior a través de la pared rectal anterior; la ecografía transrectal guía la biopsia por zonas y la resección transuretral reseca la zona transicional desde la uretra.",
      trap: "La próstata no rodea la uretra esponjosa del pene, sino la uretra prostática; las vesículas seminales quedan por encima y detrás, no dentro de la próstata.",
      source: "Moore 9e, cap. 6 (p. 929)",
    },
    {
      term: "Conducto deferente: trayecto y relaciones",
      essential:
        "El conducto deferente continúa al epidídimo, asciende dentro del cordón espermático por el conducto inguinal, entra a la pelvis y termina unido a la vesícula seminal para formar el conducto eyaculador.",
      detail:
        "En la pelvis cruza por encima del uréter y pasa por el lado y la base de la vejiga, donde se dilata en la ampolla. Su pared muscular gruesa permite peristalsis rápida; la vasectomía se practica en el escroto, cerca del polo superior del testículo, cortando este conducto.",
      why: "Su trayecto largo obliga a distinguirlo de vasos y del uréter en cirugía pélvica, y su palpación como cordón firme orienta la exploración escrotal.",
      how: "Para localizarlo en la vasectomía se palpa el cordón espermático por detrás del epidídimo, se aísla el conducto, que se siente como un macarrón firme, y se corta y ocluye.",
      trap: "El conducto deferente no desemboca directamente en la uretra: se une antes a la vesícula seminal y el producto es el conducto eyaculador.",
      source: "Moore 9e, cap. 6 (p. 929)",
    },
  ],
  histologia: [
    {
      term: "Epidídimo y conducto deferente",
      essential:
        "El epidídimo es un conducto muy enrollado tapizado por epitelio seudoestratificado cilíndrico con estereocilios, donde los espermatozoides maduran y se almacenan; el conducto deferente tiene el mismo epitelio y una muscular propia muy gruesa.",
      detail:
        "En el epidídimo, las células principales reabsorben líquido y secretan glucoproteínas que modifican la membrana del espermatozoide, mientras los estereocilios amplían la superficie de absorción. El deferente tiene luz estrecha con pliegues longitudinales y muscular en tres capas: longitudinal interna, circular media y longitudinal externa.",
      why: "Los espermatozoides que salen del testículo son inmóviles e infértiles; solo adquieren motilidad y capacidad de fecundar al viajar por el epidídimo.",
      how: "La testosterona y factores del epidídimo regulan la maduración; al contraerse la muscular del deferente en la eyaculación, el contenido pasa rápido a la ampolla y al conducto eyaculador.",
      trap: "Los estereocilios no son cilios verdaderos y no se mueven: son microvellosidades largas; los cilios móviles verdaderos están en la trompa uterina.",
      source: "Ross 8e, cap. 22 (p. 849)",
    },
    {
      term: "Placenta: vellosidades coriónicas y barrera placentaria",
      essential:
        "La placenta deriva del trofoblasto (porción fetal, corión frondoso) y de la decidua basal (porción materna); las vellosidades coriónicas aumentan la superficie de intercambio entre la sangre fetal y la materna sin mezclarlas.",
      detail:
        "El sincitiotrofoblasto forma la cubierta externa multinucleada de las vellosidades y está bañado por la sangre que ocupa los espacios intervellosos; por dentro lo acompañan el citotrofoblasto y el mesodermo extraembrionario con vasos fetales. La barrera placentaria se adelgaza al avanzar el embarazo y permite el paso de oxígeno, nutrientes, IgG y hormonas, pero no de células sanguíneas.",
      why: "El sincitiotrofoblasto es la fuente de hCG, lactógeno placentario, estrógenos y progesterona que sostienen el embarazo, y su estudio explica la enfermedad trofoblástica y la circulación placentaria.",
      how: "El trofoblasto invade la decidua, destruye paredes de vasos maternos y forma los espacios intervellosos; las vellosidades del corión frondoso persisten y las del polo opuesto degeneran hacia el corión liso.",
      trap: "La barrera placentaria no es una sola capa: incluye sincitio, citotrofoblasto al inicio, mesodermo extraembrionario y endotelio capilar, y nunca mezcla las sangres.",
      source: "Ross 8e, cap. 23 (p. 893)",
    },
  ],
  fisiologia: [
    {
      term: "Diferenciación sexual embrionaria",
      essential:
        "El sexo genético (XX o XY) decide el sexo gonadal: el gen SRY del cromosoma Y dirige la formación de testículos; sin él, la gónada indiferenciada se convierte en ovario.",
      detail:
        "En el embrión XY, las células de Sertoli secretan hormona antimülleriana, que hace involucionar los conductos de Müller, y las de Leydig producen testosterona, que mantiene los conductos de Wolffian (epidídimo, deferente, vesículas seminales y conductos eyaculadores). La dihidrotestosterona, formada por la 5α-reductasa, masculiniza la próstata, el escroto y el pene; en la mujer, sin testosterona ni hormona antimülleriana, los conductos de Müller forman trompas, útero y vagina superior, y los de Wolffian degeneran.",
      why: "Este esquema explica los estados intersexuales: déficit de 5α-reductasa (genitales externos ambiguos con testículos), insensibilidad a andrógenos (fenotipo femenino con cariotipo XY) e hiperplasia suprarrenal congénita (virilización por andrógenos suprarrenales).",
      how: "Todo ocurre entre la sexta y la duodécima semana: SRY activa la vía testicular; después, la testosterona y la hormona antimülleriana actúan sobre los conductos y la dihidrotestosterona sobre el seno urogenital y el tubérculo genital.",
      trap: "Los conductos de Müller no desaparecen por testosterona sino por la hormona antimülleriana de las células de Sertoli; la testosterona conserva los de Wolffian.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      term: "Espermatogénesis y maduración espermática",
      essential:
        "La espermatogénesis ocurre en los túbulos seminíferos bajo el estímulo de la FSH y la testosterona, y convierte espermatogonias diploides en espermátides haploides que se diferencian en espermatozoides.",
      detail:
        "La espermatogonia se renueva por mitosis y forma espermatocitos primarios, que completan la meiosis I y dan espermatocitos secundarios; la meiosis II produce cuatro espermátides haploides, que sufren espermiogénesis con compactación de la cromatina, formación del acrosoma y del flagelo y pérdida de citoplasma. El proceso completo tarda unos 64 a 74 días y continúa de por vida en el varón adulto.",
      why: "Entender la meiosis y la maduración explica por qué los quimioterápicos afectan la fertilidad, por qué el epidídimo y la temperatura escrotal son indispensables y de dónde salen las anomalías cromosómicas del espermatozoide.",
      how: "Las células de Sertoli nutren y sostienen a las células germinales, forman la barrera hematotesticular y secretan proteína transportadora de andrógenos e inhibina; la testosterona difunde desde las células de Leydig y se concentra en el túbulo. Los espermatozoides inmaduros pasan al epidídimo, adquieren motilidad y se almacenan, y en el aparato femenino sufren capacitación antes de fecundar.",
      trap: "La maduración final del espermatozoide no ocurre en el testículo sino en el epidídimo, y la capacitación se completa en el tracto femenino.",
      source: "Guyton 12e, unidad XIV",
    },
  ],
  clinical: [
    "Criptorquidia: si el testículo no desciende al escroto, la orquidopexia entre los 6 y los 18 meses reduce el riesgo de infertilidad y permite vigilar el mayor riesgo de tumor germinal.",
    "Torsión testicular: dolor escrotal agudo de inicio súbito en un adolescente, con testículo elevado y reflejo cremastérico ausente; es una urgencia quirúrgica porque la isquemia causa necrosis en pocas horas.",
    "Síndrome de ovario poliquístico: hiperandrogenismo (hirsutismo, acné), oligoovulación o anovulación y ovarios poliquísticos en la ecografía; se asocia a resistencia a la insulina y requiere descartar otras causas de hiperandrogenismo.",
  ],
  questions: [
    {
      id: "rep-q7",
      subject: "anatomia",
      level: "repaso",
      q: "¿Cuál es la zona prostática que rodea la uretra prostática proximal y es el sitio donde predomina la hiperplasia prostática benigna?",
      options: [
        "Zona periférica",
        "Zona central",
        "Zona transicional",
        "Estroma fibromuscular anterior",
      ],
      answer: 2,
      explanation:
        "La hiperplasia prostática benigna se origina casi siempre en la zona transicional y periuretral, que rodea la uretra prostática, por eso los síntomas obstructivos aparecen temprano. La zona periférica es donde nace la mayoría de los carcinomas prostáticos y donde mejor se palpa el tacto rectal.",
      simple:
        "La transicional es la zona de adentro que aprieta la uretra y por eso produce síntomas urinarios.",
      why: "La zona de origen explica por qué la hiperplasia obstruye temprano y el cáncer prostático suele ser silencioso al inicio.",
      trap: "No confundas la zona de la hiperplasia (transicional) con la del carcinoma (periférica).",
      source: "Moore 9e, cap. 6 (p. 929)",
    },
    {
      id: "rep-q8",
      subject: "anatomia",
      level: "repaso",
      q: "En una histerectomía, la arteria uterina cruza por encima del uréter cerca del cuello uterino. ¿De qué vaso nace la arteria uterina?",
      options: [
        "De la arteria ilíaca interna",
        "De la arteria ilíaca externa",
        "Directamente de la aorta abdominal",
        "De la arteria pudenda interna",
      ],
      answer: 0,
      explanation:
        "La arteria uterina es rama de la división anterior de la ilíaca interna; asciende por el lado del útero dentro del ligamento ancho y se anastomosa con la arteria ovárica, que sí nace directamente de la aorta. El uréter pasa por debajo de la arteria uterina, relación que se recuerda como «agua bajo el puente».",
      simple:
        "La uterina viene de la ilíaca interna; la ovárica viene directo de la aorta.",
      why: "Conocer el cruce de la arteria uterina sobre el uréter evita lesionar el uréter al ligar la arteria.",
      trap: "La arteria ovárica no nace de la ilíaca interna: nace de la aorta abdominal.",
      source: "Moore 9e, cap. 6 (p. 929)",
    },
    {
      id: "rep-q9",
      subject: "histologia",
      level: "examen",
      q: "¿Qué característica histológica permite reconocer al conducto deferente y explica su función de transporte rápido durante la eyaculación?",
      options: [
        "Mucosa con pliegues arboriformes y epitelio simple cilíndrico sin capa muscular",
        "Epitelio estratificado plano queratinizado con glándulas mucosas",
        "Pared fina con células caliciformes y cartílago hialino",
        "Muscular lisa muy gruesa en tres capas (longitudinal, circular y longitudinal) alrededor de una mucosa con estereocilios",
      ],
      answer: 3,
      explanation:
        "El conducto deferente tiene una luz estrecha con pliegues longitudinales, epitelio seudoestratificado cilíndrico con estereocilios y una muscular propia muy gruesa de tres capas: longitudinal interna, circular media y longitudinal externa. Esa muscular potente genera contracciones peristálticas rápidas que impulsan los espermatozoides durante la eyaculación. Los pliegues arboriformes y las glándulas corresponden a la vesícula seminal.",
      simple:
        "El deferente es un tubo muscular: casi todo su espesor es músculo liso para expulsar el semen.",
      why: "La muscular gruesa distingue al deferente del epidídimo y de la vesícula seminal.",
      trap: "El epitelio del deferente no es estratificado plano queratinizado; eso pertenece a la piel o a la vagina.",
      source: "Ross 8e, cap. 22 (p. 849)",
    },
    {
      id: "rep-q10",
      subject: "histologia",
      level: "examen",
      q: "En la placenta madura, ¿qué capa del trofoblasto forma la cubierta externa multinucleada, bañada por sangre materna, que secreta hCG y lactógeno placentario?",
      options: [
        "Citotrofoblasto",
        "Sincitiotrofoblasto",
        "Mesodermo extraembrionario",
        "Decidua basal",
      ],
      answer: 1,
      explanation:
        "El sincitiotrofoblasto es una masa multinucleada sin límites celulares que erosiona el endometrio y queda en contacto con la sangre de los espacios intervellosos; en él se secretan hCG, estrógenos, progesterona y lactógeno placentario. El citotrofoblasto es la capa monoestratificada de células mitóticas que lo alimenta y desaparece hacia el final del embarazo.",
      simple:
        "El sincitio es la capa sin paredes celulares que toca la sangre materna y fabrica las hormonas del embarazo.",
      why: "De ahí salen las hormonas que mantienen el embarazo y que se miden en sangre y orina.",
      trap: "La placenta no mezcla sangre materna y fetal: la barrera placentaria las separa.",
      source: "Ross 8e, cap. 23 (p. 893)",
    },
    {
      id: "rep-q11",
      subject: "fisiologia",
      level: "examen",
      q: "¿Cuál es el efecto principal de la FSH sobre el testículo?",
      options: [
        "Estimular a las células de Leydig para secretar testosterona",
        "Producir la maduración final de los espermatozoides en el epidídimo",
        "Actuar sobre las células de Sertoli para sostener la espermatogénesis y producir inhibina",
        "Desencadenar la contracción del conducto deferente durante la eyaculación",
      ],
      answer: 2,
      explanation:
        "La FSH actúa sobre las células de Sertoli: estimula la espermatogénesis, la síntesis de proteína transportadora de andrógenos y la secreción de inhibina, que frena la FSH por retroalimentación. La LH, en cambio, estimula a las células de Leydig para producir testosterona.",
      simple: "FSH = Sertoli (sostiene); LH = Leydig (testosterona).",
      why: "Explica por qué la FSH es necesaria para la fertilidad masculina aunque la testosterona dependa sobre todo de la LH.",
      trap: "La maduración en el epidídimo depende de la testosterona y del ambiente luminal, no de la FSH directamente.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      id: "rep-q12",
      subject: "fisiologia",
      level: "examen",
      q: "¿Qué hormona es responsable del cambio del endometrio de proliferativo a secretor, con glándulas tortuosas ricas en glucógeno?",
      options: [
        "La progesterona del cuerpo lúteo",
        "La FSH hipofisaria",
        "La hCG del trofoblasto",
        "La inhibina de las células de la granulosa",
      ],
      answer: 0,
      explanation:
        "Tras la ovulación, el cuerpo lúteo secreta progesterona y estrógenos. La progesterona transforma el endometrio proliferativo en secretor: glándulas tortuosas y saculadas con glucógeno, estroma edematoso y arterias espirales enrolladas, listo para la implantación. Si no hay embarazo, caen progesterona y estrógenos y se desprende la capa funcional.",
      simple:
        "Los estrógenos construyen el endometrio; la progesterona lo amuebla para recibir al embrión.",
      why: "El endometrio secretor es el entorno que necesita el blastocisto para implantarse.",
      trap: "La hCG no transforma el endometrio: mantiene al cuerpo lúteo para que siga produciendo progesterona.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      id: "rep-q13",
      subject: "fisiologia",
      level: "examen",
      q: "En el embrión masculino, ¿qué hormona de las células de Sertoli induce la regresión de los conductos de Müller?",
      options: [
        "Testosterona",
        "Dihidrotestosterona (DHT)",
        "Estradiol",
        "Hormona antimülleriana (sustancia inhibidora de Müller)",
      ],
      answer: 3,
      explanation:
        "El gen SRY del cromosoma Y dirige la formación de testículos; las células de Sertoli emiten hormona antimülleriana, que hace desaparecer los conductos de Müller, mientras la testosterona de Leydig mantiene los conductos de Wolffian (epidídimo, deferente, vesículas seminales) y la dihidrotestosterona, derivada de la testosterona, masculiniza los genitales externos y la próstata.",
      simple:
        "Sertoli borra lo femenino con hormona antimülleriana; Leydig construye lo masculino con testosterona y la DHT cierra los genitales externos.",
      why: "Explica los trastornos de diferenciación sexual y por qué la próstata y los genitales externos dependen de la dihidrotestosterona.",
      trap: "La testosterona conserva los conductos de Wolffian; no hace regresar los de Müller.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      id: "rep-q14",
      subject: "clinica",
      level: "clinico",
      q: "Un adolescente de 14 años llega con dolor escrotal izquierdo intenso de inicio súbito hace 2 horas, náuseas y testículo elevado; el reflejo cremastérico está ausente. ¿Cuál es la conducta inicial más adecuada?",
      options: [
        "Cirugía exploradora urgente con fijación bilateral del testículo",
        "Tratamiento con antibióticos para epididimitis y revisión en una semana",
        "Ecografía transrectal y alta con analgésicos",
        "Esperar 24 horas y repetir la exploración",
      ],
      answer: 0,
      explanation:
        "El cuadro es típico de torsión testicular, una urgencia quirúrgica: la rotación del cordón espermático ocluye primero el drenaje venoso y luego la irrigación arterial. La exploración quirúrgica inmediata permite destorcer y fijar el testículo si aún es viable, y fijar también el contralateral por el riesgo de torsión bilateral. Retrasar la cirugía más de unas 6 horas compromete la viabilidad testicular.",
      simple:
        "Dolor escrotal súbito con reflejo cremastérico ausente es torsión: quirófano, no esperar.",
      why: "Es la causa más frecuente de pérdida testicular en adolescentes y el tiempo es testículo.",
      trap: "La epididimitis da dolor más gradual con fiebre, disuria y reflejo cremastérico conservado; ante la duda, se explora.",
      source: "Moore 9e, cap. 6 (p. 929)",
    },
    {
      id: "rep-q15",
      subject: "clinica",
      level: "clinico",
      q: "Una embarazada de 34 semanas acude por cefalea intensa y visión borrosa; su presión arterial es 162/104 mmHg y la proteinuria es positiva. ¿Cuál es el diagnóstico más probable y el principio de manejo?",
      options: [
        "Embarazo ectópico; se confirma con β-hCG y se opera de inmediato",
        "Preeclampsia; requiere evaluación materna y fetal y, si hay criterios de gravedad, interrupción del embarazo",
        "Hipertensión gestacional transitoria; solo reposo y control en una semana",
        "Infección de vías urinarias; se trata con antibióticos y se descarta preeclampsia",
      ],
      answer: 1,
      explanation:
        "La preeclampsia aparece después de las 20 semanas con hipertensión (≥140/90 mmHg) y proteinuria o daño de órganos blanco (cefalea, alteraciones visuales, dolor en hipocondrio derecho, elevación de enzimas hepáticas o creatinina). El tratamiento definitivo es el nacimiento del producto y la vía se decide según la edad gestacional y la gravedad materna y fetal.",
      simple:
        "Después de la semana 20: presión alta más proteínas en orina o datos de daño de órganos es preeclampsia; la cura es terminar el embarazo.",
      why: "Es una de las principales causas de muerte materna y fetal en México y puede progresar a eclampsia y síndrome HELLP.",
      trap: "La hipertensión crónica preexiste al embarazo o aparece antes de las 20 semanas; la preeclampsia se define después de ese corte.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      id: "rep-q16",
      subject: "anatomia",
      level: "repaso",
      q: "¿Qué papel cumple el plexo pampiniforme dentro del cordón espermático?",
      options: [
        "Transporta los espermatozoides desde el epidídimo hasta el conducto eyaculador",
        "Drena la sangre del testículo y, al rodear la arteria testicular, intercambia calor y mantiene el testículo unos 2 a 3 °C por debajo de la temperatura corporal",
        "Secreta el líquido alcalino que neutraliza la acidez vaginal",
        "Forma la túnica vaginal que rodea al testículo",
      ],
      answer: 1,
      explanation:
        "El plexo pampiniforme es una red venosa que drena el testículo y envuelve a la arteria testicular; por intercambio de calor a contracorriente enfría la sangre arterial y mantiene la temperatura escrotal 2 a 3 °C por debajo de la corporal, condición necesaria para la espermatogénesis. El transporte de espermatozoides corresponde al conducto deferente, la secreción alcalina a la próstata y las vesículas seminales, y la túnica vaginal al proceso vaginal del peritoneo.",
      simple:
        "El plexo pampiniforme es el radiador del testículo: enfría la sangre que llega para que los espermatozoides se formen bien.",
      why: "Explica por qué el varón con varicocele, es decir con dilatación del plexo, puede tener infertilidad y por qué el testículo no descendido se calienta y se atrofia.",
      trap: "Las venas del plexo no transportan espermatozoides: drenan sangre; el epidídimo y el deferente son las vías.",
      source: "Moore 9e, cap. 6 (p. 929)",
    },
  ],
  flashcards: [
    {
      id: "rep-f7",
      subject: "anatomia",
      front:
        "¿Qué zona de la próstata rodea la uretra y cuál es el sitio habitual del carcinoma?",
      back: "La zona transicional, junto con la periuretral, rodea la uretra prostática y es la sede de la hiperplasia benigna; la zona periférica es la sede más frecuente del carcinoma.",
      detail:
        "La próstata está debajo del cuello vesical, delante del recto y por encima del diafragma urogenital; los conductos eyaculadores la atraviesan.",
      source: "Moore 9e, cap. 6 (p. 929)",
    },
    {
      id: "rep-f8",
      subject: "histologia",
      front:
        "¿Qué epitelio reviste al epidídimo y al conducto deferente, y cuál es su especialización?",
      back: "Epitelio seudoestratificado cilíndrico con estereocilios, que son microvellosidades largas e inmóviles que amplían la superficie de absorción.",
      detail:
        "El epidídimo madura y almacena espermatozoides; el deferente añade una muscular de tres capas (longitudinal, circular y longitudinal) muy gruesa.",
      source: "Ross 8e, cap. 22 (p. 849)",
    },
    {
      id: "rep-f9",
      subject: "histologia",
      front:
        "¿Qué dos componentes forman la placenta y qué hace el sincitiotrofoblasto?",
      back: "Porción fetal: corión frondoso derivado del trofoblasto; porción materna: decidua basal. El sincitiotrofoblasto cubre las vellosidades, se baña en sangre materna y secreta hCG y lactógeno placentario.",
      detail:
        "La barrera placentaria (sincitio, citotrofoblasto, mesodermo y endotelio fetal) separa la sangre materna de la fetal sin mezclarlas.",
      source: "Ross 8e, cap. 23 (p. 893)",
    },
    {
      id: "rep-f10",
      subject: "fisiologia",
      front:
        "¿Qué hormona de las células de Sertoli hace involucionar los conductos de Müller y qué hormona mantiene los conductos de Wolffian?",
      back: "La hormona antimülleriana (sustancia inhibidora de Müller) elimina los conductos de Müller; la testosterona de las células de Leydig conserva los conductos de Wolffian.",
      detail:
        "La dihidrotestosterona, derivada de la testosterona por la 5α-reductasa, masculiniza próstata, escroto y pene; sin SRY, la gónada indiferenciada se vuelve ovario.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      id: "rep-f11",
      subject: "fisiologia",
      front:
        "¿Cuánto tarda la espermatogénesis y dónde adquieren motilidad los espermatozoides?",
      back: "Unos 64 a 74 días desde la espermatogonia hasta el espermatozoide; la maduración y la adquisición de motilidad ocurren en el epidídimo, y la capacitación final en el aparato femenino.",
      detail:
        "Cada espermatocito primario da dos secundarios y cuatro espermátides haploides; el proceso depende de FSH, testosterona y células de Sertoli.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      id: "rep-f12",
      subject: "clinica",
      front:
        "¿Cuál es el manejo del testículo no descendido (criptorquidia) y por qué no se debe esperar demasiado?",
      back: "Orquidopexia quirúrgica para llevarlo al escroto, idealmente entre los 6 y los 18 meses de edad, porque el calor y la posición anormal aumentan el riesgo de infertilidad y de tumor germinal.",
      detail:
        "La mayoría de los testículos descienden solos en los primeros meses; si no lo hacen, pueden quedar en el conducto inguinal o en el abdomen.",
      source: "Moore 9e, cap. 6 (p. 929)",
    },
  ],
};
