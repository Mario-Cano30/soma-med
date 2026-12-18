import type { QuestionBoost } from "../question-enhance";

export const BOOST: Record<string, QuestionBoost> = {
  "teg-q1": {
    simple:
      "Las células madre viven en la capa más profunda (la basal) y ahí fabrican células nuevas para toda la epidermis.",
    why: "Solo la capa basal toca la membrana basal y se divide: cada división manda una célula hacia arriba en su camino a morir en la superficie.",
    trap: "El córneo son células muertas y el lúcido solo existe en palmas y plantas; ninguno se divide.",
    mechanism:
      "Los queratinocitos basales (capa germinativa) proliferan sobre la membrana basal; sus hijas ascienden y se diferencian: espinoso (desmosomas), granuloso (gránulos de queratohialina), lúcido solo en piel gruesa y córneo (corneocitos anucleados). El recambio completo tarda unas 4 semanas.",
    whyNot:
      "El córneo está formado por células muertas sin núcleo: no pueden dividirse. El granuloso ya está en diferenciación avanzada y el lúcido es una banda translúcida de la piel gruesa, también sin capacidad mitótica.",
    keyPoint:
      "Renovación epidérmica nace en la basal: dividirse abajo, morir arriba en la superficie.",
  },
  "teg-q2": {
    simple:
      "El estrato lúcido es una capa extra transparente que solo aparece donde la piel es gruesa y soporta mucho roce.",
    why: "Palmas y plantas reciben fricción intensa y necesitan una capa córnea extra gruesa; el lúcido marca esa piel gruesa.",
    trap: "Si ves lúcido, piensa en palma o planta; en cara y cuero cabelludo la piel es fina y no se distingue.",
    mechanism:
      "En la piel gruesa de palmas y plantas, entre el granuloso y el córneo se interpone el estrato lúcido: células claras ricas en eleidina, ya anucleadas, que refuerzan la barrera mecánica donde la epidermis es más gruesa (hasta 1.5 mm).",
    whyNot:
      "La piel fina de la cara, el cuero cabelludo y el dorso de la mano carecen de estrato lúcido distinguible: tienen una epidermis delgada sin esa capa adicional.",
    keyPoint: "Lúcido = piel gruesa (palmas y plantas) solamente.",
  },
  "teg-q3": {
    simple:
      "Debajo de la piel, la hipodermis es grasa de empaquetado: aísla del frío y amortigua los golpes.",
    why: "El tejido adiposo subcutáneo almacena energía, aísla térmicamente y permite que la piel se deslice sobre los planos profundos.",
    trap: "El epitelio queratinizado es la epidermis (arriba), no la hipodermis.",
    mechanism:
      "La hipodermis (tejido subcutáneo) es tejido conjuntivo laxo rico en adipocitos, con vasos, nervios y septos fibrosos que anclan la piel a la fascia o al músculo. Su espesor varía por sitio (abdominal frente a palpebral) y por sexo.",
    whyNot:
      "El epitelio estratificado queratinizado pertenece a la epidermis. El cartílago hialino no forma parte de la piel. El músculo liso de la dermis (arrector pili) es un componente menor, no el tejido principal subcutáneo.",
    keyPoint:
      "Hipodermis = grasa más conjuntivo laxo: aislamiento y amortiguación.",
  },
  "teg-q4": {
    simple:
      "El aceite de la piel (el sebo) no sale por un poro directo: se vacía dentro del folículo del pelo.",
    why: "Por eso el acné se forma dentro del folículo: sebo atrapado, bacterias y células descamadas tapan el conducto.",
    trap: "Las ecrinas sí tienen conducto propio a la superficie; las sebáceas no.",
    mechanism:
      "Las glándulas sebáceas son holocrinas y están asociadas al folículo pilosebáceo: acumulan lípidos hasta destruirse y liberar el sebo en el canal folicular. Abundan en cara, espalda y cuero cabelludo; faltan en palmas y plantas.",
    whyNot:
      "No desembocan en el sudor ecrino ni en la matriz ungueal. Y sí tienen conducto: el del folículo piloso. Las que abren directo a la superficie son las ecrinas, con su conducto espiralado propio.",
    keyPoint:
      "Sebácea → folículo piloso (holocrina). Ecrina → superficie directa.",
  },
  "teg-q5": {
    simple:
      "La barrera que no deja salir el agua ni entrar bichos es la última capa muerta, con su grasa entre células.",
    why: "El estrato córneo de «ladrillos y mortero» (corneocitos más lípidos lamelares) mantiene hidratado el cuerpo y fuera a los microorganismos.",
    trap: "La dermis da resistencia y la hipodermis aislamiento térmico, pero la barrera anti-agua es el córneo.",
    mechanism:
      "Los corneocitos anucleados están embebidos en lípidos lamelares (ceramidas, colesterol y ácidos grasos) secretados por los cuerpos lamelares del granuloso: impermeabilizan la epidermis con una pérdida transepidérmica de agua mínima y bloquean microorganismos y alérgenos. Si se destruye (quemadura, eczema), el cuerpo se deshidrata y se infecta con facilidad.",
    whyNot:
      "La dermis reticular da resistencia mecánica, no impermeabilidad. La hipodermis aísla térmicamente. El plexo vascular profundo nutre los tejidos, pero no sella la superficie.",
    keyPoint: "Barrera = córneo: corneocitos (ladrillos) + lípidos (mortero).",
  },
  "teg-q6": {
    simple:
      "La piel usa la luz del sol para fabricar vitamina D desde una grasa que ya trae.",
    why: "Por eso la exposición solar moderada mantiene la vitamina D; sin sol (o con protección total) baja y sufre el hueso.",
    trap: "El retinol es la vitamina A, no el precursor de la D. No los mezcles en el examen.",
    mechanism:
      "El 7-deshidrocolesterol epidérmico absorbe radiación UVB (290–315 nm) y se convierte en colecalciferol (vitamina D3); después el hígado lo hidroxila a calcidiol y el riñón a calcitriol (la forma activa), que aumenta la absorción intestinal de calcio y fosfato y mineraliza el hueso.",
    whyNot:
      "El LDL transporta colesterol en la sangre: no es el precursor cutáneo. El ácido araquidónico es precursor de eicosanoides (prostaglandinas). El retinol es la vitamina A.",
    keyPoint: "Sol + 7-deshidrocolesterol → D3; hígado y riñón la activan.",
  },
  "teg-q7": {
    mechanism:
      "Es una célula dendrítica epidérmica de origen medular, con gránulos de Birbeck; captura antígenos en la piel, madura y migra por los linfáticos al ganglio, donde presenta péptidos en MHC-II a los linfocitos T. Es el centinela de la inmunidad cutánea y una pieza clave en la dermatitis de contacto.",
    whyNot:
      "El melanocito fabrica melanina y la transfiere al queratinocito: pigmento, no inmunidad. La célula de Merkel es un mecanorreceptor del tacto fino. El queratinocito basal produce queratina y forma la epidermis.",
    keyPoint:
      "Langerhans = centinela inmune; melanocito = pigmento; Merkel = tacto.",
  },
  "teg-q8": {
    mechanism:
      "Es una glándula tubulosa que desemboca en el folículo piloso (por encima de la sebácea), presente en axila, periné, areola y oído (ceruminosa). Se activa en la pubertad bajo andrógenos; su secreción viscosa, rica en proteínas y lípidos, adquiere olor al degradarse por las bacterias de la piel. La hidradenitis supurativa afecta precisamente este complejo folículo-apocrino.",
    whyNot:
      "La ecrina desemboca directo en la superficie con conducto espiralado y produce sudor acuoso termorregulador. La sebácea es holocrina y oleosa. La ceruminosa es una apocrina modificada del conducto auditivo, no la de la axila y el periné que busca la pregunta.",
    keyPoint:
      "Apocrina = al folículo y huele; ecrina = a la superficie y enfría.",
  },
  "teg-q9": {
    mechanism:
      "Los dermatomas torácicos siguen bandas segmentarias: T4 a nivel de los pezones, T6 en la apófisis xifoides y T10 a nivel del ombligo. Explorar estos puntos de referencia permite estimar el nivel sensitivo de una lesión medular antes de pedir imagen.",
    whyNot:
      "T4 corresponde a las tetillas y T6 a la región xifoidea, ambos por arriba del ombligo. L1 inerva la ingle, por debajo del ombligo. El punto umbilical clásico es T10.",
    keyPoint: "Tetillas T4 · xifoides T6 · ombligo T10 · ingle L1.",
  },
  "teg-q10": {
    mechanism:
      "Regla de los nueve (Wallace) en el adulto: cabeza 9%, cada brazo 9%, cada pierna 18%, tronco anterior 18%, tronco posterior 18% y periné 1%. Aquí el tronco anterior (18%) más el brazo derecho completo (9%) suman 27%. Ese porcentaje alimenta la fórmula de Parkland (4 mL × kg × % quemado en 24 h) para la reposición de líquidos.",
    whyNot:
      "El 18% sería solo el tronco anterior, sin contar el brazo. El 22% no corresponde a ninguna combinación de la regla. El 36% duplicaría el tronco (anterior más posterior) sin quemadura dorsal. Además, en niños la regla cambia: la cabeza pesa más y las piernas menos.",
    keyPoint:
      "Adulto: brazo 9, pierna 18, tronco 18 por cara. Aquí 18 + 9 = 27%.",
  },
  "teg-q11": {
    mechanism:
      "Es un corpúsculo grande, con láminas concéntricas («a cebolla»), ubicado en dermis profunda e hipodermis. De adaptación rápida (fásica), responde mejor a vibración de 200–300 Hz y a presión profunda transitoria. Su señal viaja por fibras A-beta hacia los cordones posteriores; el diapasón de 128 Hz explora esta vía y se pierde temprano en la neuropatía diabética.",
    whyNot:
      "Merkel es de adaptación lenta (presión sostenida, forma y textura) y está en la epidermis basal. Ruffini también es lento y detecta estiramiento sostenido de la piel. Las terminaciones nerviosas libres responden al dolor, la temperatura y el picor, no a la vibración fina.",
    keyPoint:
      "Pacini profundo y rápido = vibración; Merkel y Ruffini lentos = presión y estiramiento.",
  },
  "teg-q12": {
    mechanism:
      "Son fibras simpáticas posganglionares que, excepcionalmente, liberan acetilcolina sobre receptores muscarínicos M3 de la glándula ecrina: una sinapsis simpática pero colinérgica. El hipotálamo anterior integra la temperatura central y periférica y dispara el sudor termorregulador. La atropina y otros anticolinérgicos bloquean el M3: piel seca y riesgo de golpe de calor.",
    whyNot:
      "El simpático clásico es adrenérgico (noradrenalina) en corazón y vasos, pero en las ecrinas es colinérgico: esa es justo la excepción que preguntan. No existe inervación parasimpática de la piel para sudar. La sustancia P pertenece a fibras sensitivas nociceptivas, no al control sudoríparo.",
    keyPoint:
      "Ecrina = simpático colinérgico (acetilcolina en M3). La excepción que siempre preguntan.",
  },
  "teg-q13": {
    mechanism:
      "Es un haz oblicuo de músculo liso que va de la vaina del folículo a la dermis papilar, inervado por el simpático. Al contraerse eleva el pelo («piel de gallina»), comprime la glándula sebácea ayudando a exprimir el sebo y, en animales peludos, atrapa aire como aislante térmico; en humanos es un reflejo vestigial.",
    whyNot:
      "El músculo papilar está en el corazón y evita la inversión de las válvulas AV. El dartos es el músculo liso del escroto. El ciliar acomoda el cristalino en el ojo. Ninguno se inserta en el folículo piloso ni eriza el pelo.",
    keyPoint:
      "Erector del pelo = arrector pili: simpático, piel de gallina y exprime la sebácea.",
  },
  "teg-q14": {
    mechanism:
      "La radiación, la conducción y la convección dependen de gradientes a favor: si el ambiente se acerca a la temperatura cutánea (unos 35 °C), pierden eficacia o incluso ganan calor. La evaporación sigue funcionando porque arrastra calor latente (unas 580 kcal por litro evaporado) siempre que la humedad ambiental lo permita. Con humedad alta, el sudor gotea sin evaporar y sobreviene el golpe de calor.",
    whyNot:
      "Radiación, conducción y convección solo eliminan calor si el ambiente está más frío que la piel; en ejercicio con calor ambiental quedan igualadas o se invierten. Y el sudor que simplemente gotea tampoco enfría: solo enfría el que se evapora.",
    keyPoint:
      "Con calor ambiente, solo evapora quien suda: unas 580 kcal por litro evaporado.",
  },
  "teg-q15": {
    mechanism:
      "Es una enfermedad inflamatoria crónica mediada por el eje IL-23/IL-17/TNF: hiperproliferación queratinocítica con recambio epidérmico acelerado (de 4 semanas a pocos días), paraqueratosis (núcleos retenidos en el córneo), acantosis regular con crestas elongadas, papilas dérmicas dilatadas y microabscesos de neutrófilos (de Munro) en el córneo. La clínica típica son placas extensoras (codos, rodillas, cuero cabelludo) con escama plateada.",
    whyNot:
      "La dermatitis atópica prefiere los pliegues flexores, cursa con espongiosis y predomina en niños con atopia. La tiña muestra hifas en el córneo (PAS positivo). El pénfigo vulgar da ampollas intraepidérmicas por anticuerpos contra la desmogleína, no escamas plateadas.",
    keyPoint:
      "Placa extensora + escama plateada + Munro = psoriasis (eje IL-23/IL-17).",
  },
  "teg-q16": {
    mechanism:
      "Es un signo de fragilidad dermoepidérmica: al frotar piel aparentemente sana, la epidermis se desprende. En el pénfigo vulgar, los anticuerpos anti-desmogleína 3 desarman los desmosomas (acantólisis suprabasal) y la epidermis se separa al mínimo roce. También es positivo en la necrólisis epidérmica tóxica, por apoptosis masiva de queratinocitos.",
    whyNot:
      "La dermatitis herpetiforme da vesículas agrupadas y muy pruriginosas por depósitos de IgA en las papilas dérmicas, sin Nikolsky franco. La porfiria cutánea tarda fragiliza la piel al sol, pero no da este signo. La psoriasis en placa no despega la epidermis al frotar.",
    keyPoint:
      "Nikolsky positivo = epidermis que se pela: pénfigo vulgar o necrólisis tóxica.",
  },
  "h-q20_1": {
    mechanism:
      "Es una sola capa de células cúbicas (ancho casi igual a la altura) con núcleo redondo central, apoyada sobre la membrana basal. Su citoplasma y sus organelos permiten secretar, absorber y transportar activamente: forma conductos de glándulas exocrinas, folículos tiroideos, túbulos renales y recubre la superficie del ovario.",
    whyNot:
      "Alvéolos y endotelio vascular son epitelio plano simple, hecho para intercambiar gases y sangre. La epidermis y el esófago son estratificados planos, de protección. La vejiga y los cálices renales son urotelio (de transición), no cúbico simple.",
    keyPoint:
      "Cúbico simple = secretar y absorber en una fila cuadrada: conductos, tiroides y túbulo renal.",
  },
  "h-q20_2": {
    mechanism:
      "Todas las células contactan la membrana basal (es una sola capa real), pero las basales cortas no alcanzan la luz y las altas sí (ciliadas y caliciformes): los núcleos quedan a distintas alturas y simula varios estratos. Es el epitelio respiratorio de tráquea y bronquios, con su aparato mucociliar de limpieza.",
    whyNot:
      "No tiene más de 10 capas: tiene una sola. Sí tiene membrana basal completa, de hecho todas se apoyan en ella. Y no cambia de forma con la distensión: eso es propio del urotelio de la vejiga.",
    keyPoint:
      "Seudo = parece estratificado, pero todas las células tocan la basal.",
  },
  "h-q20_3": {
    mechanism:
      "Las células superficiales son grandes, en cúpula o «sombrilla» (a veces binucleadas), con placas apicales de uroplaquinas y pliegues fusiformes que se despliegan al llenarse la vejiga, duplicando el área sin romperse. La barrera es impermeable incluso a la orina hipertónica y tóxica (cálices, uréter, vejiga y uretra proximal).",
    whyNot:
      "El borde en cepillo con microvellosidades es del intestino y del túbulo proximal, para absorber glucosa. Ningún epitelio secreta queratina hacia la luz vesical. Y los cilios móviles 9+2 son de la vía aérea y la trompa uterina, no del urotelio.",
    keyPoint: "Urotelio = sombrilla impermeable y elástica para guardar orina.",
  },
  "h-q20_4": {
    mechanism:
      "El cilio móvil tiene un axonema de 9 dobletes periféricos más 2 singletes centrales (patrón 9+2); los brazos internos y externos de dineína, dependientes de ATP, hacen caminar un doblete sobre el vecino y el par central convierte ese deslizamiento en flexión rítmica (batido metacronal coordinado). Nace de un cuerpo basal de 9 tripletes. El cilio primario sensorial es 9+0 e inmóvil.",
    whyNot:
      "El patrón 9+0 sin dineína funcional es el cilio primario sensorial, que no barre moco. El cuerpo basal tiene 9 tripletes, no un axonema 9+2. Los haces de actina entrelazados por fimbrina son la estructura interna de microvellosidades y estereocilios, sin axonema.",
    keyPoint:
      "Móvil = 9+2 con dineína; sensorial = 9+0; cuerpo basal = 9 tripletes.",
  },
  "h-q20_5": {
    mechanism:
      "La unión ocluyente (zonula occludens) es un cinturón apical de claudinas y ocludinas unidas por proteínas ZO (ZO-1/2/3) al citoesqueleto de actina: sella la vía paracelular y actúa como cerca de polaridad. El desmosoma (mácula adherens) usa placas densas con desmogleínas y desmocolinas (cadherinas) unidas a filamentos intermedios de queratina de ambas células: resistencia mecánica. El hemidesmosoma ancla la célula a la lámina basal mediante integrina α6β4.",
    whyNot:
      "Las conexinas forman uniones comunicantes (nexus) que dejan pasar iones y señales: no sellan ni resisten. La integrina α6β4 es propia de hemidesmosomas (célula–matriz), no de desmosomas entre células. La actina-miosina y la colágena IV no son las proteínas adhesivas de estos complejos.",
    keyPoint:
      "Ocluyente = claudina/ocludina (sella); desmosoma = cadherina-queratina (resiste); hemidesmosoma = integrina (ancla).",
  },
  "h-q20_6": {
    mechanism:
      "La célula sebácea acumula gotas lipídicas en su citoplasma hasta que se desintegra por apoptosis y libera todo junto con el sebo; después es reemplazada por mitosis de las células basales del acino. Los ejemplos clásicos son las glándulas sebáceas y las de Meibomio del párpado.",
    whyNot:
      "La merocrina libera por exocitosis de vesículas sin perder citoplasma: la célula sobrevive intacta. La apocrina pierde solo el ápice (la fracción lipídica de la leche). La endocrina secreta hormonas a la sangre, sin conducto y sin lisis celular.",
    keyPoint:
      "Holo = muere entera (sebácea); mero = exocitosis (páncreas); apo = pierde la punta (mama).",
  },
  "h-q20_7": {
    mechanism:
      "Lee dos datos a la vez: la forma nuclear y el borde apical. Una fila de núcleos redondos centrales es cúbico simple; núcleos escalonados con un pincel de cilios arriba es seudoestratificado ciliado; varias capas coronadas por células grandes en cúpula es urotelio. Cada morfología corresponde a su función: transportar, barrer el moco y distenderse con sellado.",
    whyNot:
      "Células planas sin núcleo serían el estrato córneo de la epidermis. El urotelio no tiene cilios 9+2 en su superficie: tiene cúpulas. El seudoestratificado no tiene células en sombrilla binucleadas: eso es el urotelio. Y ninguno de los tres es un plano estratificado queratinizado.",
    keyPoint:
      "Núcleos en fila = cúbico; escalonados más cilios = seudoestratificado; cúpulas arriba = urotelio.",
  },
  "h-q20_8": {
    mechanism:
      "El mucinógeno no se tiñe en H&E: el acino mucoso se ve claro y espumoso («vacío») y las gotitas de mucina empujan el núcleo, aplanado, contra la base. El acino seroso tiene abundante retículo endoplasmático rugoso basal y gránulos proteicos apicales: se tiñe oscuro, rosado-moráceo, con núcleo redondo central-basal y luz estrecha.",
    whyNot:
      "La descripción invertida (seroso claro y mucoso oscuro) contradice la química: la proteína con RER tiñe oscuro y la mucina tiñe pálido. No ambos tiñen de azul brillante idéntico en H&E. Y los acinos mucosos existen en salivales y otros territorios, no solo en el páncreas endocrino (que ni siquiera es exocrino).",
    keyPoint:
      "Seroso oscuro con núcleo redondo; mucoso claro y espumoso con núcleo aplastado al piso.",
  },
  "h-q20_9": {
    mechanism:
      "La zonula occludens forma una barrera de difusión lateral («cerca» o fence) en el mosaico fluido: las proteínas apicales (SGLT, canales) no se mezclan con las basolaterales (Na+/K+-ATPasa, receptores) porque el cinturón de claudinas y ocludinas bloquea su paso en el plano de la membrana. Así el epitelio transporta en una dirección definida: absorbe de un lado y expulsa del otro.",
    whyNot:
      "Las mitocondrias no cruzan enteras de una célula a otra por las uniones. Anclar los cilios es tarea del cuerpo basal/centriolo. Degradar proteínas mal plegadas corresponde al proteosoma y al retículo endoplasmático, no a la unión estrecha.",
    keyPoint:
      "La unión estrecha es sello y cerca: no deja pasar sustancias ni mezclar los dominios de membrana.",
  },
  "h-q20_10": {
    mechanism:
      "Merocrina (exocitosis limpia, la más común): páncreas exocrino, parótida y salivales. Apocrina (desprendimiento del ápice con gotas lipídicas envueltas en membrana): la fracción grasa de la leche en la mama lactante. Holocrina (lisis total): sebáceas y de Meibomio, donde el producto es una masa lipídica que exige destruir la célula entera para liberarse.",
    whyNot:
      "La sebácea no es merocrina ni la parótida holocrina: están cruzadas. La merocrina no destruye la célula y la holocrina no es exocitosis de vesículas intactas. Y las glándulas del tubo digestivo son mayormente merocrinas (salivales, páncreas), no exclusivamente holocrinas.",
    keyPoint: "Mero = páncreas/parótida; apo = mama; holo = sebácea.",
  },
  "h-q20_11": {
    mechanism:
      "Es un cinturón continuo en forma de banda (zonula) en la región más apical, formado por claudinas y ocludinas sobre proteínas ZO: sella la vía paracelular entre la luz y la lámina propia (función de barrera) e impide que las proteínas apicales y basolaterales se mezclen por difusión lateral (función de cerca).",
    whyNot:
      "El desmosoma (mácula adherens) da resistencia mecánica uniendo filamentos intermedios de queratina, pero no sella el paso paracelular. El hemidesmosoma basal ancla la célula a la lámina basal con integrinas. La unión comunicante (nexus, de conexinas) deja pasar iones y señales: comunica, no sella.",
    keyPoint:
      "La que sella arriba es la zonula occludens (claudinas y ocludinas).",
  },
  "h-q20_12": {
    trap: "No lo confundas con el penfigoide ampolloso: ahí la ampolla es subepidérmica (anti-BP180), más tensa y profunda; en el vulgar es intraepidérmica y frágil.",
    mechanism:
      "Los autoanticuerpos IgG contra la desmogleína 3 (y la 1) de los desmosomas del estrato espinoso hacen que las cadherinas pierdan adhesión: los queratinocitos se separan (acantólisis) y el líquido intercelular forma ampollas intraepidérmicas flácidas que se rompen con facilidad (Nikolsky positivo). Afecta piel y mucosas; sin tratamiento hay pérdida de barrera y riesgo vital.",
    whyNot:
      "La membrana basal no se engrosa con fibrosis en esta enfermedad: el daño es entre queratinocitos del espinoso. Los cilios bronquiales no tienen relación con las desmogleínas de la piel. Y las uniones comunicantes no se calcifican: lo que se deshace es el desmosoma.",
    keyPoint:
      "Anti-desmogleína 3 → acantólisis → ampolla flácida intraepidérmica (pénfigo vulgar).",
  },
  "h-q20_13": {
    trap: "Si un epitelio tuviera vasos propios sería tejido conjuntivo, no epitelio: los vasos siempre están debajo, en la lámina propia.",
    mechanism:
      "Todo epitelio es avascular por definición: descansa sobre su membrana basal y bajo ella hay tejido conectivo laxo vascularizado (lámina propia), cuyos capilares difunden oxígeno y nutrientes a través de la basal hasta las células basales; los desechos siguen la misma ruta en sentido inverso. Por eso el epitelio no puede ser muy grueso: más allá de unas 150–200 µm, la difusión ya no alcanza.",
    whyNot:
      "Los epitelios internos no absorben aire atmosférico. Los eritrocitos no migran entre las uniones estrechas: esa barrera lo impide. Y la glucogenólisis no sustituye al oxígeno: sin difusión desde capilares cercanos, el epitelio se necrosa.",
    keyPoint:
      "Epitelio avascular: se nutre por difusión desde la lámina propia vascularizada.",
  },
};
