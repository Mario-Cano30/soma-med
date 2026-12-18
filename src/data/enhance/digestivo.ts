import type { QuestionBoost } from "../question-enhance";

export const BOOST: Record<string, QuestionBoost> = {
  "dig-q1": {
    simple: "A la papila duodenal llegan juntos el colédoco (bilis) y el conducto pancreático principal (jugo del páncreas).",
    why: "Esa confluencia explica por qué un cálculo enclavado ahí causa a la vez ictericia y pancreatitis.",
    trap: "El cístico conecta la vesícula con el colédoco, pero no desemboca en la papila. El conducto torácico es linfático.",
    mechanism:
      "El colédoco y el conducto pancreático principal (de Wirsung) se unen en la ampolla hepatopancreática, rodeada por el esfínter de Oddi, y desembocan en la papila duodenal mayor (2ª porción del duodeno).",
    whyNot:
      "Solo el cístico conecta la vesícula con el hepático común: no llega a la papila. Los hepáticos derecho e izquierdo se unen antes para formar el hepático común. El conducto torácico desemboca en el ángulo yugulosubclavio izquierdo, no en el duodeno.",
    keyPoint: "Papila duodenal mayor = colédoco + Wirsung juntos, con esfínter de Oddi.",
  },
  "dig-q2": {
    simple: "Las células parietales del estómago fabrican el ácido y el factor intrínseco que salva a la B12.",
    why: "El factor intrínseco es indispensable para absorber B12: su pérdida causa anemia perniciosa.",
    trap: "Las principales hacen pepsinógeno y las G gastrina: la parieta es la única que acidifica.",
    mechanism:
      "Las células parietales (oxínticas) tienen una H+/K+-ATPasa apical que bombea H+ a cambio de K+, con anhidrasa carbónica que genera H+ y HCO3- (el bicarbonato pasa a la sangre: marea alcalina). Además secretan factor intrínseco, esencial para absorber B12 en el íleon terminal.",
    whyNot:
      "Las células principales secretan pepsinógeno (y lipasa gástrica), no HCl. Las mucosas superficiales producen moco protector, no ácido. Las células G liberan gastrina al torrente sanguíneo para estimular la acidez, pero no la producen.",
    keyPoint: "Parietal = HCl (H+/K+-ATPasa) + factor intrínseco (para B12).",
  },
  "dig-q3": {
    simple: "La secretina pide bicarbonato para neutralizar el ácido que llega al duodeno.",
    why: "Sin neutralización del quimo ácido, el duodeno se ulceraría y las enzimas pancreáticas no funcionarían.",
    trap: "La CCK contrae la vesícula y la gastrina sube el ácido: la secretina es para el bicarbonato.",
    mechanism:
      "Las células S del duodeno liberan secretina ante un quimo con pH ácido (<4.5): el páncreas responde con jugo rico en bicarbonato y agua (células centroacinares y ductales) para neutralizar el quimo. La CCK (células I) estimula enzimas pancreáticas y contracción vesicular; la gastrina estimula la secreción gástrica.",
    whyNot:
      "La secreción de HCl gástrico la aumenta la gastrina, no la secretina (que la inhibe). La contracción de la vesícula es efecto de la CCK. El vaciamiento gástrico lo frenan la grasa duodenal y la CCK.",
    keyPoint: "Secretina = bicarbonato pancreático. CCK = enzimas + vesícula. Gastrina = ácido gástrico.",
  },
  "dig-q4": {
    simple: "El falciforme marca la división anatómica: lóbulo derecho grande e izquierdo pequeño.",
    why: "La división anatómica (falciforme) difiere de la funcional (segmentos portales): clave en cirugía hepática.",
    trap: "Caudado y cuadrado son lóbulos de la cara visceral, no los que separa el falciforme.",
    mechanism:
      "El ligamento falciforme, con el ligamento redondo (resto de la vena umbilical) en su borde libre, divide la superficie diafragmática en lóbulo derecho e izquierdo. La división funcional por la vena porta es distinta: sigue la línea de Cantlie y define los segmentos (I–VIII) en los que se basa la segmentectomía hepática.",
    whyNot:
      "Los lóbulos caudado y cuadrado se ven en la cara visceral alrededor del hilio, no los separa el falciforme. Los segmentos anteriores/posteriores son divisiones funcionales portales. Cara diafragmática y visceral son superficies del órgano, no lóbulos.",
    keyPoint: "Falciforme = división anatómica izquierda/derecha (la funcional es portal: Cantlie).",
  },
  "dig-q5": {
    simple: "Las vellosidades están tapizadas por enterocitos que absorben y caliciformes que lubrican.",
    why: "La proporción enterocito/caliciforme cambia con las enfermedades: en el colon predominan las caliciformes.",
    trap: "Las de Paneth están en el fondo de las criptas (defensinas), no en el vértice de la vellosidad.",
    mechanism:
      "El epitelio de la vellosidad es cilíndrico simple con enterocitos (borde en cepillo absortivo con enzimas) y células caliciformes mucosas, más escasas (más abundantes hacia el colon). En la base de las criptas están las de Paneth y las células madre.",
    whyNot:
      "Las caliciformes solas no absorben nutrientes: secretan moco. Las de Paneth viven en el fondo de la cripta, no en el vértice de la vellosidad. El escamoso estratificado no reviste el intestino delgado sano.",
    keyPoint: "Vellosidad = enterocitos (absorben) + caliciformes (moco); Paneth en la cripta.",
  },
  "dig-q6": {
    simple: "La CCK es la señal de la grasa: contrae la vesícula y abre el esfínter para soltar la bilis.",
    why: "Entenderla explica por qué una comida grasa dispara el cólico biliar cuando hay cálculo.",
    trap: "La secretina se ocupa del bicarbonato y la gastrina del estómago: no de la vesícula.",
    mechanism:
      "Las células I del duodeno liberan colecistoquinina ante grasas y aminoácidos: contrae el músculo de la vesícula biliar y relaja el esfínter de Oddi, vertiendo bilis concentrada al duodeno para emulsionar grasas. También estimula la secreción enzimática pancreática.",
    whyNot:
      "La gastrina estimula la secreción gástrica ácida y el crecimiento de la mucosa, no contrae la vesícula. La secretina estimula el bicarbonato pancreático. La motilina regula el complejo motor migratorio del ayuno.",
    keyPoint: "CCK = contrae vesícula + relaja Oddi + enzimas pancreáticas.",
  },
  "dig-q7": {
    mechanism:
      "La arteria mesentérica superior nace de la aorta a nivel de L1 y riega desde el duodeno distal hasta los dos tercios proximales del colon transverso: yeyuno, íleon, ciego, colon ascendente y la mayor parte del transverso. La mesentérica inferior (L3) riega el resto del transverso, el descendente y el recto superior; el tronco celíaco riega el estómago, duodeno proximal, hígado y bazo.",
    whyNot:
      "El tronco celíaco riega el intestino anterior (estómago, duodeno proximal, hígado, bazo), no yeyuno ni íleon. La mesentérica inferior cubre colon descendente y recto. La ilíaca interna es pélvica (vejiga, genitales, recto inferior).",
    keyPoint: "AMS = del duodeno distal al colon transverso (yeyuno, íleon, ciego, colon derecho).",
  },
  "dig-q8": {
    mechanism:
      "La cola es la única porción intraperitoneal del páncreas: se extiende hacia el hilio del bazo junto a los vasos esplénicos. La cabeza y el proceso uncinado son retroperitoneales, pegados al duodeno y a los vasos mesentéricos.",
    whyNot:
      "La cabeza y el proceso uncinado están fijos al retroperitoneo, abrazados por el duodeno. El cuerpo también es retroperitoneal (posterior a la bolsa omental). Solo la cola es intraperitoneal y se relaciona con el hilio esplénico.",
    keyPoint: "Cola del páncreas = única intraperitoneal, junto al hilio del bazo.",
  },
  "dig-q9": {
    mechanism:
      "El esófago está revestido por epitelio escamoso estratificado no queratinizado: resistente a la fricción del bolo sin capa córnea. En la unión gastroesofágica cambia a cilíndrico mucoso (estómago), donde la barrera es moco + bicarbonato.",
    whyNot:
      "El cilíndrico simple con microvellosidades es del intestino y del estómago. El escamoso queratinizado es de la piel (y del esófago de algunas especies, no del humano). El pseudoestratificado ciliado es respiratorio.",
    keyPoint: "Esófago = escamoso estratificado NO queratinizado; estómago = cilíndrico mucosecretor.",
  },
  "dig-q10": {
    mechanism:
      "La bilis sale del hepatocito a los canalículos y fluye en sentido OPUESTO a la sangre: de la zona centrolobulillar hacia los conductillos del espacio portal. La sangre, en cambio, va de la tríada portal (zona 1) hacia la vena central (zona 3). Esa contracorriente explica por qué la zona 3 tiene menos O2 y más P450.",
    whyNot:
      "La sangre va del espacio porta hacia la vena central; la bilis al revés. La bilis no viaja en el espacio de Disse (ese es perisinusoidal, para plasma). Los canalículos biliares no llevan sangre.",
    keyPoint: "Bilis: del centro del lobulillo hacia la tríada (opuesto a la sangre).",
  },
  "dig-q11": {
    mechanism:
      "La grasa en el duodeno es el freno más potente del vaciamiento gástrico: desencadena el reflejo enterogástrico y libera CCK, que relaja el antro y contrae el píloro, dejando que la grasa se digiera despacio y se absorba. La distensión gástrica lo acelera por vago-músculo, y el pH ácido duodenal también frena por secretina/reflejos.",
    whyNot:
      "La distensión del antro estimula el vaciamiento, no lo frena. La gastrina estimula la secreción ácida y la motilidad gástrica. El pH ácido del cuerpo gástrico no es el freno principal: es la grasa duodenal.",
    keyPoint: "Grasa en el duodeno = freno máximo (CCK + enterogástrico).",
  },
  "dig-q12": {
    mechanism:
      "El íleon terminal reabsorbe cerca del 95% de las sales biliares por el transportador apical ASBT dependiente de sodio; la vena porta las devuelve al hígado para recircular (circulación enterohepática, 6–10 veces al día). Solo el 5% escapa al colon, donde las bacterias las convierten en ácidos biliares secundarios.",
    whyNot:
      "El duodeno y el yeyuno absorben nutrientes, no la mayoría de las sales biliares. El colon ascendente recibe solo la fracción no reabsorbida. La resección del íleon terminal causa diarrea colerética malabsortiva por sales que llegan al colon.",
    keyPoint: "Íleon terminal = recicla 95% de sales biliares (circulación enterohepática).",
  },
  "dig-q13": {
    mechanism:
      "Las células intersticiales de Cajal, entre las capas musculares, son marcapasos del tubo digestivo: generan las ondas lentas eléctricas que fijan la frecuencia de las contracciones. Las parietales secretan ácido, las de Paneth defensinas y las M transportan antígenos sobre placas de Peyer.",
    whyNot:
      "Las parietales secretan HCl y factor intrínseco: no generan el ritmo. Las de Paneth son inmunitarias en las criptas. Las células M son de la superficie epitelial sobre el tejido linfoide.",
    keyPoint: "Cajal = marcapasos intestinal (ondas lentas).",
  },
  "dig-q14": {
    mechanism:
      "Dolor epigástrico intenso irradiado en cinturón a la espalda, náuseas y vómito tras comida copiosa con alcohol, con lipasa >3 veces el límite superior: cumple criterios de pancreatitis aguda (2 de 3: dolor típico, enzimas, imagen). La autodigestión por activación prematura del tripsinógeno con inflamación retroperitoneal explica la irradiación y el íleo paralítico.",
    whyNot:
      "La apendicitis duele en fosa ilíaca derecha con migración desde el epigastrio y sin lipasa alta. La colecistitis duele en hipocondrio derecho con Murphy positivo y sin lipasa 5×. La obstrucción intestinal alta da vómito bilioso, distensión y niveles, sin lipasa elevada.",
    keyPoint: "Dolor en cinturón + alcohol + lipasa 5× = pancreatitis aguda.",
  },
  "dig-q15": {
    mechanism:
      "Diarrea crónica, distensión, pérdida de peso, anemia ferropénica y biopsia con atrofia vellositaria e hiperplasia de criptas: enfermedad celíaca. El tamizaje de elección es la antitransglutaminasa tisular IgA (con IgA total para descartar déficit), confirmada por biopsia. Los anticuerpos antimitocondriales son de cirrosis biliar primaria, el ANCA de vasculitis, y la anti-gliadina ya no se recomienda por baja especificidad.",
    whyNot:
      "Los antimitocondriales son de la cirrosis biliar primaria, no de la celíaca. El ANCA es de vasculitis (p. ej., granulomatosis con poliangeítis). La anti-gliadina IgG tiene baja especificidad y se abandonó como tamizaje.",
    keyPoint: "Celíaca: tamizaje con antitransglutaminasa IgA + biopsia (atrofia vellositaria).",
  },
  "dig-q16": {
    mechanism:
      "El hepatocito conjuga la bilirrubina con ácido glucurónico (UGT1A1), haciéndola hidrosoluble para excretarla en la bilis. La conjugada puede aparecer en la orina (coluria) en la colestasis, mientras la no conjugada no se filtra por su unión a la albúmina. La conjugación es hepática y la mayor parte de la bilirrubina proviene del catabolismo del hemo de eritrocitos viejos.",
    whyNot:
      "La no conjugada va unida a albúmina: no se filtra libremente por el riñón. La conjugación ocurre en el hepatocito, no en el bazo ni el intestino. Y casi toda la bilirrubina deriva del hemo (80% de eritrocitos), aunque una parte menor es no eritroidea.",
    keyPoint: "Conjugada = hidrosoluble → bilis (y orina en colestasis); no conjugada = unida a albúmina.",
  },
  "h-q5_1": {
    mechanism:
      "La parótida es la glándula salival mayor más grande; su conducto parotídeo (de Stensen) desemboca en la papila parótida frente al segundo molar superior. La submandibular tiene el conducto de Wharton (piso de boca, carúncula sublingual) y la sublingual el de Rivinus (pliegues sublinguales), además de las glándulas salivales menores (von Ebner en la lengua).",
    whyNot:
      "La submandibular es la segunda en tamaño y su conducto va a la carúncula sublingual, no a la papila parótida. La sublingual es la menor de las mayores y drena en los pliegues sublinguales. Las de von Ebner son linguales menores serosas, no la mayor.",
    keyPoint: "Parótida = la más grande → conducto de Stensen → papila frente al 2º molar superior.",
  },
  "h-q5_2": {
    mechanism:
      "La mucosa masticatoria (encía, paladar duro) presenta epitelio estratificado plano cornificado (sin núcleos superficiales) o paracornificado (conserva núcleos), adaptado a frotamiento y compresión contra la lengua y los alimentos. El paladar duro se une al periostio en la mayor parte de su superficie.",
    whyNot:
      "El cilíndrico simple es del estómago e intestino, no del paladar duro. El de transición es urinario. El glandular es de otras mucosas. El paladar duro es masticatorio, con epitelio cornificado/paracornificado.",
    keyPoint: "Paladar duro = mucosa masticatoria: plano estratificado cornificado o paracornificado.",
  },
  "h-q5_3": {
    mechanism:
      "Las papilas filiformes son las más pequeñas y abundantes, con epitelio estratificado plano muy cornificado, carecen de corpúsculos gustativos y cumplen función mecánica (frotar y retener alimento). Las fungiformes, caliciformes y foliadas tienen corpúsculos y participan en el gusto.",
    whyNot:
      "Las caliciformes son grandes, con foso y cientos de botones; las fungiformes son de honguito con botones; las foliadas forman pliegues laterales con botones. Ninguna es la pequeña sin corpúsculos: esa es la filiforme.",
    keyPoint: "Filiformes = pequeñas, abundantes, cornificadas, mecánicas y sin botones gustativos.",
  },
  "h-q5_4": {
    mechanism:
      "Las glándulas linguales serosas de von Ebner vacían su secreción en la base del surco de las papilas caliciformes (y foliadas): limpian el surco para permitir responder a estímulos gustativos nuevos (flujo continuo). Las de Brunner son duodenales mucosas alcalinas, las de Bowman nasales serosas y las de Littre intestinales.",
    whyNot:
      "Las de Brunner son submucosas del duodeno (moco alcalino). Las de Bowman son de la mucosa olfatoria. Las de Littre son glándulas uretrales. Ninguna baña el surco gustativo de la lengua.",
    keyPoint: "Von Ebner = serosas linguales que lavan el surco de las caliciformes.",
  },
  "h-q5_5": {
    mechanism:
      "El corpúsculo gustativo tiene tres tipos celulares: neuroepiteliales (sensoriales, con microvellosidades hacia el poro y sinapsis con nervios VII, IX, X), de sostén (estructura y trofismo) y basales (progenitoras que renuevan el botón cada 10–14 días).",
    whyNot:
      "Ameloblastos, odontoblastos y cementoblastos son del diente. Neumocitos tipo I/II y macrófagos son alveolares. Células principales, parietales y mucosas son gástricas. El botón gustativo es neuroepitelial.",
    keyPoint: "Botón gustativo: neuroepitelial (sensorial) + sostén + basal (progenitora).",
  },
  "h-q5_6": {
    mechanism:
      "Los ameloblastos producen el esmalte (prismas minerales acelulares, el tejido más duro) y los odontoblastos depositan la dentina, que es el tejido dental más abundante y rodea la pulpa. El cemento lo forman los cementoblastos. La dentina es avascular y se sitúa por debajo del esmalte y por fuera de la pulpa.",
    whyNot:
      "Los odontoblastos producen dentina, no esmalte. Los fibroblastos y queratinocitos no fabrican esmalte. La dentina, no el esmalte, es el tejido más abundante del diente.",
    keyPoint: "Ameloblastos → esmalte (acelular). Odontoblastos → dentina (la más abundante).",
  },
  "h-q5_7": {
    mechanism:
      "La papila filiforme es cónica/puntiaguda con epitelio muy queratinizado y sin corpúsculos gustativos; las fungiformes (honguito, con botones) y caliciformes (foso, con cientos de botones) tienen epitelio más delgado y sensorial. La forma y la queratinización son la clave al microscopio.",
    whyNot:
      "La filiforme no tiene forma de hongo: la fungiforme sí. Todas las papilas no se ven igual: justamente la forma las distingue. Las caliciformes sí tienen surco profundo con glándulas de von Ebner en la base.",
    keyPoint: "Filiforme = cónica y muy cornificada, sin botones. Fungiforme/caliciforme = más delgadas y gustativas.",
  },
  "h-q5_8": {
    mechanism:
      "Los 5 sabores básicos son dulce, salado, ácido, amargo y umami (glutamato). Se perciben en papilas fungiformes, foliadas y caliciformes; las filiformes no tienen corpúsculos gustativos. El picante no es un sabor: es dolor/quimioestesia por capsaicina en fibras trigeminales.",
    whyNot:
      "«Picante» y «metálico» no son sabores básicos (son sensaciones trigeminales/otros). No son solo dulce y amargo: son cinco. Las fungiformes sí tienen botones.",
    keyPoint: "5 sabores: dulce, salado, ácido, amargo, umami. El picante es dolor, no sabor.",
  },
  "h-q5_9": {
    mechanism:
      "Salado (Na+ por canales ENaC) y ácido (H+ por canales como OTOP1 o bloqueo de K+) actúan directo sobre canales iónicos y despolarizan; dulce, amargo y umami usan receptores acoplados a proteína G (familias T1R y T2R) con segundos mensajeros (IP3, AMPc → Ca2+ → ATP). Dos estrategias de transducción para un mismo fin: despolarizar la célula gustativa.",
    whyNot:
      "Dulce y umami no entran por canales de Na+: usan T1R GPCR. No todos los sabores dependen exclusivamente de canales iónicos: los amargos usan GPCR. El amargo se detecta en varias papilas (caliciformes, foliadas, fungiformes), no solo en la lengua.",
    keyPoint: "Salado/ácido = canales iónicos directos. Dulce/amargo/umami = GPCR (T1R/T2R).",
  },
  "h-q5_10": {
    mechanism:
      "El paladar duro soporta fricción directa al masticar contra la lengua sobre el periostio: por eso su mucosa masticatoria es cornificada/paracornificada. El paladar blando es flexible y móvil (músculo esquelético), con mucosa de revestimiento no queratinizada y glándulas.",
    whyNot:
      "El paladar blando no es hueso: es musculoso y móvil. El paladar duro no es un epitelio absortivo de glucosa: es de protección. El urotelio es urinario, no oral.",
    keyPoint: "Paladar duro (fricción, sobre periostio) = cornificado; blando (móvil) = revestimiento.",
  },
  "h-q5_11": {
    mechanism:
      "Los ameloblastos degeneran al erupcionar el diente y el esmalte queda acelular e incapaz de regenerarse; en cambio los odontoblastos permanecen vivos en la periferia de la pulpa y depositan dentina secundaria durante toda la vida. Por eso la caries penetra el esmalte sin respuesta biológica, pero la dentina responde formando dentina reactiva.",
    whyNot:
      "El esmalte no está irrigado por capilares: es acelular, eso explica su incapacidad. Los odontoblastos no forman esmalte: forman dentina. El esmalte no es 80% agua: es ~96% mineral con una minoría de agua y materia orgánica.",
    keyPoint: "Ameloblasto muere al erupcionar (esmalte acelular, no regenera). Odontoblasto vive (dentina secundaria).",
  },
  "h-q5_12": {
    mechanism:
      "Las 8–12 papilas caliciformes (circunvaladas) forman la V lingual delante del surco terminal y albergan cientos de corpúsculos gustativos en las paredes de su foso profundo, bañado por glándulas serosas de von Ebner. Las filiformes (mecánicas), fungiformes (honguito) y foliadas (pliegues laterales) tienen otras distribuciones.",
    whyNot:
      "Las filiformes cubren el dorso con formas cónicas sin botones. Las fungiformes se dispersan por el dorso como honguitos. Las foliadas están en los bordes laterales posteriores. Las que forman la V son las caliciformes.",
    keyPoint: "V lingual delante del surco terminal = caliciformes (circunvaladas).",
  },
  "h-q5_13": {
    mechanism:
      "El paladar duro tiene epitelio plano estratificado queratinizado/paraqueratinizado sobre mucoperiostio (sin submucosa en el rafe), mientras el paladar blando es no queratinizado, con músculo esquelético, glándulas y sensibilidad gustativa vía nervio vago (X) y petroso mayor (VII). La función (fricción frente a flexibilidad y deglución) explica la diferencia.",
    whyNot:
      "El paladar duro no es respiratorio seudoe. No carece de lámina propia. Ninguno tiene epitelio cilíndrico simple con cilios: el duro es estratificado plano. El blando no es óseo: es muscular.",
    keyPoint: "Duro: cornificado sobre mucoperiostio. Blando: no cornificado, músculo + glándulas (X y VII para el gusto).",
  },
  "h-q5_14": {
    mechanism:
      "Dulce (T1R2+T1R3), umami (T1R1+T1R3) y amargo (T2R) activan GPCR con segundos mensajeros (IP3/AMPc → calcio → ATP). En cambio salado (Na+ por ENaC) y ácido (H+ por OTOP1 o bloqueo de K+) despolarizan directamente por flujo iónico. Dos familias de mecanismos conviven en la misma papila.",
    whyNot:
      "No todos usan GPCR: salado y ácido usan canales. El amargo es GPCR (T2R) y el salado es canal: no comparten mecanismo. Las filiformes no tienen botones gustativos: no concentran sabor.",
    keyPoint: "Dulce/umami/amargo = GPCR; salado/ácido = canales iónicos.",
  },
  "h-q5_15": {
    trap: "No todo es seroso: la parótida sí, pero la sublingual es predominantemente mucosa. Las tres tienen células mioepiteliales en sus ácinos.",
    mechanism:
      "La parótida es 100% serosa (rica en amilasa/ptialina), la submandibular es mixta de predominio seroso con semilunas serosas y la sublingual mixta de predominio mucoso (saliva viscosa lubricante). Los ácinos serosos son basófilos y enzimáticos; los mucosos, pálidos y ricos en mucina. Los conductos estriados modifican la saliva (reabsorben Na+ y Cl− y secretan K+ y HCO3−).",
    whyNot:
      "Decir que la parótida es 100% mucosa invierte la realidad. Todas tienen conductos y secretan saliva (no son endocrinas). Las mioepiteliales existen en las tres, no solo en la sublingual.",
    keyPoint: "Parótida serosa · submandibular mixta serosa · sublingual mixta mucosa (las 3 con mioepitelio).",
  },
  "h-q5_16": {
    trap: "La cuerda del tímpano (VII) lleva el gusto de 2/3 anteriores y el IX el del 1/3 posterior: el V3 solo lleva sensibilidad general de la lengua, no el gusto.",
    mechanism:
      "El gusto lingual tiene una inervación por regiones: VII (cuerda del tímpano) para los 2/3 anteriores, IX (glosofaríngeo) para el 1/3 posterior (caliciformes y foliadas) y X para la epiglotis/faringe. Por eso la lesión de cada nervio altera una región distinta. La filiforme no envía sabor: solo tacto por V.",
    whyNot:
      "El hipogloso (XII) es motor de la lengua: no lleva gusto. El trigémino (V3) lleva sensibilidad general, no gusto. Las filiformes no tienen botones gustativos: no envían sabor dulce.",
    keyPoint: "Gusto: VII = 2/3 anteriores · IX = 1/3 posterior · X = epiglotis/faringe.",
  },
  "h-q6_1": {
    mechanism:
      "En el tubo digestivo el plexo submucoso (de Meissner) está en la submucosa (regula secreción y flujo local) y el mientérico (de Auerbach) entre las capas circular y longitudinal de la muscular externa (motilidad). Juntos forman el sistema nervioso entérico, con reflejos independientes del sistema nervioso central.",
    whyNot:
      "Meissner no está en la mucosa ni en la serosa. Auerbach no está en la mucosa. Y no están exclusivamente en la lámina propia: uno en submucosa y otro en la muscular externa.",
    keyPoint: "Meissner = submucosa (secreción) · Auerbach = muscular externa (motilidad).",
  },
  "h-q6_2": {
    mechanism:
      "La mucosa esofágica tiene epitelio plano estratificado sin estrato córneo (no queratinizado, resiste fricción) y su muscular externa tiene una particularidad: el tercio superior es músculo estriado (esquelético, control voluntario), el medio es mixto y el inferior es liso (involuntario), reflejo de su origen embriológico mixto.",
    whyNot:
      "El cilíndrico simple es gástrico, no esofágico. El de transición es urinario. El seudoestratificado ciliado es respiratorio. Y el tercio superior es estriado, no liso.",
    keyPoint: "Esófago: epitelio plano estratificado no queratinizado; muscular estriada arriba → lisa abajo.",
  },
  "h-q6_3": {
    mechanism:
      "Las glándulas fúndicas son tubulares simples ramificadas, con células parietales, principales, mucosas del cuello y enteroendocrinas; los pliegues longitudinales del estómago vacío se llaman rugae (arrugas gástricas), que se aplanan al llenarse.",
    whyNot:
      "Acinosas compuestas son de páncreas y salivales, no del estómago. Foliculares son del tiroides. Tubulares rectas describiría glándulas intestinales, no fúndicas. Y los pliegues gástricos no se llaman villi: son rugae.",
    keyPoint: "Fúndicas = tubulares simples ramificadas; pliegues del estómago = rugae.",
  },
  "h-q6_4": {
    mechanism:
      "Es una célula principal (cimógena): RER basal abundante (basofilia) y gránulos de cimógeno apicales con pepsinógeno (que se activa a pepsina con HCl) y una lipasa débil. La parietal, en cambio, tiene sistema tubulovesicular, canalículo intracelular y mitocondrias (eosinófila). Las del cuello secretan moco alcalino y las enteroendocrinas, gastrina u otras hormonas.",
    whyNot:
      "La parietal se ve eosinófila con canalículos, y secreta HCl y factor intrínseco, no pepsinógeno. La mucosa del cuello secreta moco. La enteroendocrina secreta hormonas. RER basal + gránulos apicales = célula principal.",
    keyPoint: "Principal = RER basal morado + gránulos apicales (pepsinógeno). Parietal = rosada + canalículos (HCl).",
  },
  "h-q6_5": {
    mechanism:
      "La célula parietal (oxíntica) tiene sistema tubulovesicular, canalículo intracelular y abundantes mitocondrias (eosinófila): produce HCl con la H+/K+-ATPasa apical y el factor intrínseco que permite absorber B12 en el íleon terminal.",
    whyNot:
      "Pepsinógeno y amilasa son de la célula principal y el páncreas/salivales. Bicarbonato y mucina son de las mucosas superficiales. Somatostatina e histamina provienen de células enteroendocrinas y mastocitos. Canalículo + mitocondrias = parietal.",
    keyPoint: "Parietal = HCl + factor intrínseco (H+/K+-ATPasa).",
  },
  "h-q6_6": {
    mechanism:
      "La muscular externa del estómago tiene tres capas (de profunda a externa): oblicua, circular media y longitudinal externa. La capa oblicua adicional permite la trituración y mezcla potente del quimo, a diferencia del tubo digestivo típico de dos capas.",
    whyNot:
      "Solo circular y longitudinal es lo típico del resto del tubo digestivo, no del estómago. Invertir el orden (longitudinal profunda, oblicua media) es incorrecto. Y no es músculo estriado en las tres capas: es liso (salvo el tercio superior esofágico).",
    keyPoint: "Estómago: 3 capas musculares = oblicua (profunda) + circular + longitudinal.",
  },
  "h-q6_7": {
    mechanism:
      "De la luz hacia afuera en el esófago: epitelio plano estratificado no queratinizado, lámina propia, muscular de la mucosa, submucosa, muscular externa (estriada en el tercio superior, mixta en el medio, lisa en el inferior) y adventicia. La banda gruesa morada hacia la luz es el epitelio protector.",
    whyNot:
      "El cilíndrico simple con vellosidades es intestinal. El urotelio con cartílago hialino es de vías urinarias y tráquea. El cúbico simple con músculo cardíaco no describe al esófago. Y la muscular externa superior es estriada.",
    keyPoint: "Esófago: plano estratificado no queratinizado por dentro; músculo estriado arriba.",
  },
  "h-q6_8": {
    mechanism:
      "En la unión gastroesofágica, las células mucosas superficiales (foveolares) del estómago secretan moco espeso insoluble con bicarbonato atrapado en el gel, que mantiene un pH cercano a 7 justo sobre la membrana apical pese al pH luminal de 1–2. Las prostaglandinas estimulan esa secreción protectora.",
    whyNot:
      "Pepsinógeno y HCl son productos de células principales y parietales, no protectores. La queratina dura es de la piel (y del esófago de algunos animales). Las sales biliares llegan al duodeno por el colédoco, no al cardias.",
    keyPoint: "Transición gastroesofágica = moco + HCO3− protector (pH neutro en la superficie).",
  },
  "h-q6_9": {
    mechanism:
      "En H&E: la célula parietal es grande, redondeada/piramidal, muy eosinófila (cientos de mitocondrias) y predomina en cuello/istmo; la principal es basófila (RER) en la base del fondo glandular. La tinción y la posición son la clave.",
    whyNot:
      "Invertir colores y posiciones (parietal morada abajo) contradice la micrografía. Ambas se ven con citoplasma, no blancas como grasa. La parietal está en el estómago, no solo en el duodeno.",
    keyPoint: "Parietal = rosada, arriba (cuello/istmo). Principal = morada, abajo (fondo).",
  },
  "h-q6_10": {
    mechanism:
      "La barrera mucosa gástrica: moco insoluble rico en bicarbonato (estimulado por prostaglandinas), uniones estrechas apicales entre células epiteliales, renovación continua del epitelio y flujo sanguíneo mucosal que arrastra el H+ reabsorbido. La prostaglandina E2 estimula moco, bicarbonato y flujo; los AINE que inhiben la COX debilitan la barrera y producen úlceras.",
    whyNot:
      "El epitelio gástrico es cilíndrico, no se queratiniza. Las placas de Peyer son del intestino y no neutralizan ácido gástrico. El estómago tiene flujo sanguíneo abundante: lo necesita para la barrera.",
    keyPoint: "Barrera gástrica = moco + HCO3− (prostaglandinas) + uniones estrechas + flujo sanguíneo.",
  },
  "h-q6_11": {
    mechanism:
      "La célula parietal usa anhidrasa carbónica: genera H+ y HCO3−. El H+ sale a la luz por la H+/K+-ATPasa, y el HCO3− pasa a la sangre venosa gástrica en intercambio por Cl− (intercambiador basolateral Cl−/HCO3−): la «marea alcalina» que deja la sangre gástrica alcalina tras una comida. El Cl− sigue al H+ a la luz.",
    whyNot:
      "No secretan pepsinógeno (eso es la principal). Bombear H+ a la luz en realidad acidifica la sangre de forma relativa al perder HCO3−, no produce acidosis por sí misma en condiciones normales. No inhiben la absorción de B12: el factor intrínseco que producen ES lo que la permite.",
    keyPoint: "Parietal: H+ a la luz (H+/K+-ATPasa) y HCO3− a la sangre (marea alcalina).",
  },
  "h-q6_12": {
    trap: "No es úlcera duodenal por exceso de ácido: es falta de ácido (aclorhidria) + falta de factor intrínseco → anemia megaloblástica.",
    mechanism:
      "En la gastritis autoinmune (anemia perniciosa) los autoanticuerpos destruyen células parietales: desaparece la H+/K+-ATPasa (aclorhidria con gastrina alta) y falta el factor intrínseco necesario para absorber B12 en el íleon terminal, lo que produce anemia megaloblástica y síntomas neurológicos (degeneración combinada subaguda). El aumento de riesgo de carcinoma gástrico se asocia a la gastritis crónica atrófica.",
    whyNot:
      "El exceso de pepsinógeno y la úlcera duodenal corresponden a hipersecreción (gastrinoma o H. pylori antral), no a destrucción parietal. La amilasa gástrica y la hipercalcemia no son el cuadro. La bilis no se pierde por el cardias.",
    keyPoint: "Parietal destruida → sin HCl (aclorhidria) y sin factor intrínseco → anemia perniciosa por B12.",
  },
  "h-q6_13": {
    trap: "Barrett no es queratinización ni hipertrofia muscular: es metaplasia intestinal (caliciformes) por reflujo crónico, y sobre ella se desarrolla el adenocarcinoma.",
    mechanism:
      "El reflujo ácido crónico reemplaza el epitelio plano estratificado no queratinizado del esófago distal por epitelio cilíndrico simple de tipo intestinal con células caliciformes (metaplasia intestinal de Barrett), que aumenta el riesgo de displasia y adenocarcinoma. Es una adaptación protectora frente al ácido que, paradójicamente, predispone a cáncer.",
    whyNot:
      "El epitelio no se queratiniza más: se vuelve cilíndrico intestinal. La muscular propia no se atrofia necesariamente como mecanismo del Barrett. Las glándulas cardiales no se «convierten» en metaplasia intestinal: es el epitelio de revestimiento el que cambia.",
    keyPoint: "Barrett = metaplasia intestinal (caliciformes) por reflujo → riesgo de adenocarcinoma.",
  },
  "h-q7_1": {
    mechanism:
      "La superficie absortiva del intestino delgado se amplifica unas 600 veces por tres niveles: pliegues circulares (válvulas de Kerckring, ~3×), vellosidades (~10×) y microvellosidades del borde en cepillo (~20×). Esa arquitectura maximiza la absorción de nutrientes en pocos metros de tubo.",
    whyNot:
      "Las tenias del colon y haustras pertenecen al intestino grueso (que no tiene vellosidades). Las rugae y glándulas oxínticas son gástricas. Las columnas anales son del recto. Solo pliegues, vellosidades y microvellosidades son del delgado.",
    keyPoint: "Intestino delgado: pliegues circulares + vellosidades + microvellosidades (×600 de superficie).",
  },
  "h-q7_2": {
    mechanism:
      "Las células de Paneth, en el fondo de la cripta de Lieberkühn, mantienen la inmunidad innata de la mucosa secretando defensinas alfa y beta, lisozima y TNF-alfa: regulan la microbiota y protegen a las células madre de la cripta. Los enterocitos absorben arriba, las caliciformes secretan moco y las M transportan antígenos sobre las placas de Peyer.",
    whyNot:
      "Las caliciformes secretan moco en la vellosidad y la cripta. Los enterocitos son los absortivos de la vellosidad. Las células M están sobre el tejido linfoide, no en el fondo de la cripta. Las de Paneth son las de la base.",
    keyPoint: "Paneth en la base de la cripta: defensinas, lisozima y TNF-α (inmunidad innata).",
  },
  "h-q7_3": {
    mechanism:
      "Las placas de Peyer (conglomerados de nódulos linfoides en lámina propia y submucosa, cubiertos por células M) y el vaso quilífero central son característicos del íleon, el segmento distal del intestino delgado. El duodeno tiene glándulas de Brunner, y el yeyuno tiene vellosidades largas sin Brunner ni Peyer prominentes.",
    whyNot:
      "El duodeno se identifica por las glándulas de Brunner en la submucosa. El yeyuno por vellosidades largas sin esas marcas. El conducto anal es epitelio escamoso. Las placas de Peyer señalan al íleon.",
    keyPoint: "Placas de Peyer + células M = íleon. Brunner = duodeno. Vellosidades largas sin marcas = yeyuno.",
  },
  "h-q7_4": {
    mechanism:
      "Las glándulas de Brunner son glándulas submucosas mucosas exclusivas del duodeno: secretan moco alcalino rico en HCO3− y urogastrona (EGF) hacia las criptas de Lieberkühn para neutralizar el quimo ácido y proteger la mucosa. Las de von Ebner son linguales, las de Lieberkühn son las criptas intestinales y las fúndicas son gástricas.",
    whyNot:
      "Las de von Ebner están en la lengua (serosas), no en el yeyuno. Las criptas de Lieberkühn no son glándulas submucosas: son invaginaciones mucosas del intestino. Las fúndicas son del estómago. Solo Brunner está en la submucosa del duodeno.",
    keyPoint: "Brunner = submucosa del duodeno: moco alcalino + EGF.",
  },
  "h-q7_5": {
    mechanism:
      "El intestino grueso tiene superficie lisa sin vellosidades ni pliegues circulares, con criptas rectas abundantes en caliciformes (todo el intestino grueso), y en humanos normalmente faltan las células de Paneth. Su función es reabsorber agua y electrolitos y compactar las heces.",
    whyNot:
      "Tener vellosidades largas y pliegues describe al intestino delgado. El colon no tiene epitelio estratificado plano en toda su extensión (solo la zona distal del conducto anal). Y sí posee células caliciformes, en gran abundancia.",
    keyPoint: "Colon: sin vellosidades, criptas rectas con muchas caliciformes, sin Paneth habitualmente.",
  },
  "h-q7_6": {
    mechanism:
      "De superior a inferior el conducto anal se organiza en zona colorrectal (epitelio cilíndrico simple, continuación del recto), zona de transición anal (ATZ, con epitelio mixto y transición) y zona escamosa (epitelio estratificado plano). Las tres zonas reflejan el cambio de ambiente interno húmedo al externo expuesto a fricción.",
    whyNot:
      "Zona fúndica, pilórica y cardial son regiones del estómago. Duodeno, yeyuno e íleon son del intestino delgado. Mucosa masticatoria, de revestimiento y especializada son tipos de mucosa oral. El conducto anal tiene las tres zonas colorrectal, ATZ y escamosa.",
    keyPoint: "Conducto anal: colorrectal → transición (ATZ) → escamosa.",
  },
  "h-q7_7": {
    mechanism:
      "Al microscopio: el duodeno muestra glándulas mucosas pálidas de Brunner en la submucosa; el íleon, grandes folículos linfoides de las placas de Peyer en lámina propia y submucosa. Ambos tienen vellosidades: la submucosa es la pista discriminante.",
    whyNot:
      "Invertir (duodeno con Peyer, íleon con Brunner) es el error clásico. Ninguno carece de vellosidades en su porción normal. El íleon no tiene epitelio plano estratificado: es cilíndrico simple con caliciformes.",
    keyPoint: "Duodeno = Brunner · Íleon = Peyer. Ambos con vellosidades.",
  },
  "h-q7_8": {
    mechanism:
      "En el colon la superficie luminal es plana SIN vellosidades y las válvulas de Kerckring desaparecen: solo se ven criptas de Lieberkühn largas y rectas, repletas de células caliciformes claras. Esa imagen se opone al intestino delgado, con vellosidades y vaso quilífero.",
    whyNot:
      "Las vellosidades largas con quilífero son del intestino delgado. El epitelio plano estratificado queratinizado es de piel/conducto anal distal. Los folículos tiroideos con coloide son de la tiroides. El colon es liso con muchas caliciformes.",
    keyPoint: "Colon = superficie lisa + criptas rectas + muchas caliciformes (sin vellosidades).",
  },
  "h-q7_9": {
    mechanism:
      "Por debajo de la línea pectínea el epitelio cambia a plano estratificado (zona escamosa), resistente a la fricción. Los esfínteres son dos: el interno, de músculo liso involuntario (continuación de la muscular circular), y el externo, de músculo estriado esquelético voluntario (elevador del ano controlado). Su coordinación permite la continencia.",
    whyNot:
      "El epitelio no pasa a respiratorio ciliado ni a urotelio en la piel perianal. No permanece cilíndrico simple hasta la piel: cambia en la zona escamosa. Y ambos esfínteres no son iguales: uno es liso e involuntario, el otro estriado y voluntario.",
    keyPoint: "Línea pectínea → escamoso; esfínter interno liso, externo estriado voluntario.",
  },
  "h-q7_10": {
    mechanism:
      "Los enterocitos reesterifican los ácidos grasos en el REL y los empaquetan en quilomicrones en el Golgi, que salen por exocitosis hacia el vaso quilífero central (linfático) de la vellosidad. Las células M, con sus micropliegues, transportan antígenos por transcitosis desde la luz hacia las placas de Peyer.",
    whyNot:
      "Las grasas no entran directo a los capilares sanguíneos: van primero por la linfa linfática. No se almacenan en gránulos de cimógeno (eso es de las enzimas pancreáticas). No difunden paracelularmente de forma significativa: se absorben por transporte.",
    keyPoint: "Grasa = quilomicrones → vaso quilífero (linfa). Células M = antígenos por transcitosis.",
  },
  "h-q7_11": {
    mechanism:
      "Solo el duodeno combina vellosidades con chapa estriada Y glándulas mucosas alcalinas de Brunner en la submucosa: esa combinación es única del duodeno y descarta yeyuno, íleon y colon. La chapa estriada (microvellosidades) confirma intestino delgado.",
    whyNot:
      "Ausencia de vellosidades y criptas rectas = colon. Agregados linfoides gigantes = íleon (Peyer). Epitelio plano estratificado no queratinizado = esófago. Ninguno tiene Brunner.",
    keyPoint: "Vellosidades + Brunner = duodeno (ninguna otra región lo combina).",
  },
  "h-q7_12": {
    trap: "La celíaca no da vellosidades gigantes: las destruye. Y el aplanamiento es difuso, sin tenias ni Peyer calcificadas como elemento diagnóstico.",
    mechanism:
      "En la enfermedad celíaca (intolerancia al gluten) el daño inmunomediado produce atrofia severa de vellosidades, hiperplasia de criptas y aumento de linfocitos intraepiteliales: cae la superficie de absorción y las enzimas del borde en cepillo. Resultado: malabsorción de grasas (esteatorrea), hierro, calcio y vitaminas liposolubles. El tratamiento es la dieta libre de gluten, y la biopsia mejora.",
    whyNot:
      "La hipertrofia de válvulas conniventes corresponde a otras entidades (linfoma, esprue tropical), no a la celíaca. Las tenias no desaparecen en esta enfermedad. Las placas de Peyer no se calcifican como rasgo característico.",
    keyPoint: "Celíaca = atrofia vellositaria + criptas hiperplásicas + linfocitos intraepiteliales.",
  },
  "h-q7_13": {
    trap: "El colon no tiene vellosidades (las del intestino delgado son más largas). El duodeno sí tiene chapa estriada. Y las placas de Peyer no están en la serosa: están en lámina propia/submucosa del íleon.",
    mechanism:
      "Regla histológica: Brunner = duodeno; vellosidades largas sin Brunner ni Peyer = yeyuno; Peyer = íleon; sin vellosidades con muchas caliciformes y tenias = colon. Con esa clave se distingue en segundos un corte de intestino.",
    whyNot:
      "Todos no tienen placas de Peyer en la serosa (solo el íleon, en lámina propia/submucosa). El colon no tiene vellosidades. El duodeno sí tiene chapa estriada (microvellosidades).",
    keyPoint: "Brunner → duodeno · Peyer → íleon · liso con caliciformes y tenias → colon.",
  },
  "h-q8_1": {
    mechanism:
      "El ácino hepático (de Rappaport) es la unidad funcional romboidal cuyo eje menor está definido por las ramas terminales de la vena porta y la arteria hepática, y cuyos vértices apuntan a las venas centrales. Correlaciona mejor perfusión y actividad metabólica que el lobulillo clásico (hexagonal centrado en la vena central) y se divide en zonas 1–3.",
    whyNot:
      "El lobulillo clásico es hexagonal con la vena central en el centro, no romboidal. El lobulillo portal tiene forma triangular con los espacios porta en los vértices. El espacio de Mall es un espacio periportal de drenaje linfático, no una unidad.",
    keyPoint: "Ácino de Rappaport = unidad romboidal (eje menor: tríada) con zonas 1–3.",
  },
  "h-q8_2": {
    mechanism:
      "En el ácino, la zona 1 está más cerca del eje menor y de la irrigación (periferia de los lobulillos clásicos): recibe sangre con más O2 y nutrientes. La zona 3, la más cercana a la vena central, recibe sangre ya desoxigenada y con más metabolitos, y expresa más citocromo P450: es la más vulnerable a isquemia y tóxicos.",
    whyNot:
      "Invertir (zona 3 con irrigación) contradice la dirección del flujo sinusoidal. La zona 2 es intermedia, no rodea la vena central. Y todas las zonas no reciben la misma oxigenación: la diferencia es el gradiente del sinusoide.",
    keyPoint: "Zona 1 = entrada (mucho O2) · Zona 3 = salida junto a la vena central (más vulnerabilidad).",
  },
  "h-q8_3": {
    mechanism:
      "Las células estrelladas hepáticas (de Ito) del espacio de Disse almacenan vitamina A en gotitas lipídicas y, ante daño crónico, se transforman en miofibroblastos productores de colágeno (fibrosis). Las células de Kupffer, macrófagos residentes que tapizan el sinusoide, son fagocíticas: limpian eritrocitos viejos y bacterias de la sangre portal.",
    whyNot:
      "Las de Kupffer no almacenan vitamina A: fagocitan. Los colangiocitos revisten conductos biliares. Los hepatocitos metabolizan pero no son las células fagocíticas del sinusoide. La vitamina A es de Ito y la fagocitosis de Kupffer.",
    keyPoint: "Ito/estrellada = vitamina A (y fibrosis al activarse). Kupffer = macrófago del sinusoide.",
  },
  "h-q8_4": {
    mechanism:
      "El espacio de Disse (perisinusoidal) queda entre el endotelio sinusoidal y los hepatocitos, donde se proyectan sus microvellosidades: es donde el plasma intercambia con el hepatocito. El líquido drena hacia el espacio periportal de Mall y de allí a los linfáticos del espacio porta.",
    whyNot:
      "El espacio de Mall es periportal y drena hacia el exterior del lobulillo, no hacia la vena central. Los canalículos biliares llevan bilis, no plasma. El conducto de Hering conduce bilis hacia el árbol biliar.",
    keyPoint: "Disse = perisinusoidal (plasma ↔ hepatocito) → drena al espacio de Mall (periportal).",
  },
  "h-q8_5": {
    mechanism:
      "Los hepatocitos son ~80% de la población celular del hígado (aunque no del volumen) y la mayoría en el adulto son tetraploides (4d), con algunos octaploides: la poliploidía les da mayor capacidad metabólica y de regeneración.",
    whyNot:
      "20% haploide, 50% diploide exclusivo o 10% octaploide no corresponden a la distribución real: el grueso es tetraploide. El hígado también contiene Kupffer, Ito, colangiocitos y endotelio, pero los hepatocitos dominan en número.",
    keyPoint: "Hepatocitos: ~80% de células, mayormente tetraploides (4d).",
  },
  "h-q8_6": {
    mechanism:
      "El árbol biliar está revestido por colangiocitos, y el conducto de Hering (unión entre canalículo y conductillo) actúa como reservorio de células progenitoras hepáticas capaces de regenerar hepatocitos y conductos en daño severo.",
    whyNot:
      "Las células de Ito almacenan vitamina A y forman fibrosis; no revisten conductos. Las de Kupffer son macrófagos. Los neumocitos son pulmonares. El revestimiento biliar es colangiocítico.",
    keyPoint: "Árbol biliar = colangiocitos; el conducto de Hering guarda progenitores hepáticos.",
  },
  "h-q8_7": {
    mechanism:
      "Los hepatocitos son células poliédricas eosinófilas (mitocondrias y REL abundantes) dispuestas en cordones de 1–2 células con núcleo redondo central (a veces binucleados), separadas por sinusoides claros. Los espacios blancos entre cordones son los sinusoides con sangre y células de Kupffer.",
    whyNot:
      "Células fusiformes en haces paralelos describen tendón o músculo liso. Cilíndricas con borde en cepillo son intestinales. Acinos serosos con gránulos apicales son de páncreas/salivales. El hepatocito es poligonal, eosinófilo, en cordones.",
    keyPoint: "Hepatocito = poligonal rosado en cordones, núcleo central (a veces 2), entre sinusoides claros.",
  },
  "h-q8_8": {
    mechanism:
      "En cada esquina del lobulillo clásico está la tríada portal: rama de vena porta (luz grande, pared fina), rama de arteria hepática (pared muscular redonda) y conducto biliar (revestido por epitelio cúbico simple de colangiocitos). Se reconocen por tamaño y pared entre sí.",
    whyNot:
      "Vena central, conducto pancreático e islotes son de otros territorios (la vena central está en el centro, no en la tríada). Corpúsculo renal y uréter son del riñón. Bronquiolo, arteria pulmonar y alvéolo son pulmonares.",
    keyPoint: "Tríada: vena porta (grande) + arteria hepática (muscular) + conducto biliar (cúbico).",
  },
  "h-q8_9": {
    mechanism:
      "La sangre fluye centrípetamente desde la tríada portal hacia la vena central (75% vena porta con nutrientes del intestino, 25% arteria hepática oxigenada); la bilis fluye centrífugamente, al revés: hepatocitos → canalículos → tríada portal. Esa contracorriente es la base de las zonas acinares.",
    whyNot:
      "Sangre y bilis no fluyen juntas: van en sentidos opuestos. La arteria hepática aporta ~25% del flujo (aunque ~50% del O2), no el 95%. La bilis no drena a la vena central: va hacia la tríada y el árbol biliar.",
    keyPoint: "Sangre: tríada → vena central. Bilis: hepatocito → canalículo → tríada.",
  },
  "h-q8_10": {
    mechanism:
      "Las células de Kupffer son macrófagos residentes en la luz sinusoidal que fagocitan eritrocitos envejecidos y bacterias de la vena porta. El endotelio sinusoidal es fenestrado y discontinuo, sin lámina basal continua: eso permite el intercambio rápido de plasma, proteínas y partículas con los hepatocitos a través del espacio de Disse.",
    whyNot:
      "Almacenar vitamina A es de las células de Ito, no de Kupffer. Sintetizar bilis primaria es del hepatocito. Producir eritropoyetina es del intersticio renal (y no depende del espacio de Disse).",
    keyPoint: "Kupffer = macrófago sinusoidal; endotelio fenestrado sin lámina basal = intercambio rápido.",
  },
  "h-q8_11": {
    mechanism:
      "En el ácino de Rappaport, la zona 3 (pericentral) recibe la sangre al final del sinusoide (menor presión de O2 y nutrientes) y concentra las enzimas del citocromo P450 que convierten tóxicos como el paracetamol en metabolitos reactivos (NAPQI). Por eso la zona 3 sufre necrosis centro-lobulillar en la isquemia y en la hepatotoxicidad por paracetamol (agravada por alcohol e inductores del P450).",
    whyNot:
      "La zona 3 tiene sinusoides (no carece de ellos). Las de Kupffer no destruyen hepatocitos como mecanismo principal de esta lesión: el daño es tóxico/oxidativo. La zona 1 sí tiene mitocondrias: es la mejor oxigenada.",
    keyPoint: "Zona 3: menos O2 y más P450 → necrosis centro-lobulillar (isquemia, paracetamol).",
  },
  "h-q8_12": {
    trap: "La fibrosis no la hacen los hepatocitos ni las de Kupffer: la célula estrellada activada (miofibroblasto) deposita colágeno en el espacio de Disse.",
    mechanism:
      "En la cirrosis, las células estrelladas hepáticas pierden sus gotas de vitamina A y se activan a miofibroblastos que secretan colágeno en el espacio de Disse: capilarización sinusoidal (pérdida de fenestras, formación de lámina basal), aumento de la resistencia al flujo portal (hipertensión portal) y deterioro del intercambio hepatocito-plasma (menos función sintética).",
    whyNot:
      "Las estrelladas no se convierten en conductos biliares ni fagocitan a las de Kupffer. No producen exceso de albúmina: al contrario, la cirrosis cursa con hipoalbuminemia.",
    keyPoint: "Ito activada = miofibroblasto → colágeno en Disse → capilarización → hipertensión portal.",
  },
  "h-q8_13": {
    trap: "No confundas: la zona 3 está cerca de la vena central (no recibe sangre arterial fresca) y la zona 2 no secreta toda la bilis.",
    mechanism:
      "La sangre fluye de las ramas portales y arteriales de la tríada (zona 1) hacia la vena centrolobulillar (zona 3): la zona 1 recibe la sangre más rica en O2 y nutrientes y resiste mejor la isquemia; la zona 3, con menos O2 y más citocromo P450, sufre primero necrosis isquémica y toxicidad por metabolitos (paracetamol). Las tres zonas tienen perfusión distinta, no igual.",
    whyNot:
      "La zona 3 no recibe sangre arterial pura: está al final del sinusoide. La zona 2 no secreta toda la bilis: el árbol biliar recoge la bilis de todo el lobulillo. Todas las zonas no tienen la misma oxigenación: la 1 está mejor oxigenada.",
    keyPoint: "Zona 1 = máximo O2 (resiste) · Zona 3 = mínimo O2 + P450 (sufre primero).",
  },
  "h-q9_1": {
    mechanism:
      "Las células centroacinosas, situadas dentro del ácino, son el inicio del conducto intercalar: añaden bicarbonato y agua a la secreción enzimática de los acinos. Los conductos intercalares drenan a los intralobulillares, lobulillares y finalmente al conducto pancreático principal (de Wirsung).",
    whyNot:
      "Las de Paneth son intestinales (defensinas). Las células B del islote secretan insulina (endocrino). Las de Kupffer son hepáticas. Solo las centroacinosas forman el inicio ductal dentro del ácino.",
    keyPoint: "Centroacinosas = inicio del conducto intercalar: HCO3− y agua.",
  },
  "h-q9_2": {
    mechanism:
      "Las células acinosas pancreáticas son serosas con gránulos apicales de cimógeno eosinófilos que contienen enzimas digestivas inactivas (tripsinógeno, quimotripsinógeno, procarboxipeptidasa, proelastasa, amilasa, lipasa). La base basófila es RER para sintetizarlas.",
    whyNot:
      "Insulina y glucagón son hormonas de los islotes, no de los gránulos apicales acinosos. Las sales biliares y la bilirrubina son hepáticas. El HCl es gástrico. Los gránulos de cimógeno son proenzimas digestivas.",
    keyPoint: "Gránulos de cimógeno = proenzimas digestivas (tripsinógeno, etc.) inactivas.",
  },
  "h-q9_3": {
    mechanism:
      "Secretina (células S duodenales ante quimo ácido) estimula la secreción de bicarbonato y agua por las células ductales/centroacinosas; la colecistoquinina (células I ante grasas y proteínas) estimula la secreción enzimática por las células acinosas. Las dos hormonas coordinan el jugo pancreático con lo que llega al duodeno.",
    whyNot:
      "Insulina y glucagón regulan la glucosa (islotes), no la excreción exocrina. Aldosterona y renina regulan presión y volumen. Calcitonina y PTH regulan calcio. Las reguladoras exocrinas son secretina y CCK.",
    keyPoint: "Secretina = bicarbonato; CCK = enzimas pancreáticas.",
  },
  "h-q9_4": {
    mechanism:
      "Las células beta son 60–70% de los islotes, ocupan la porción central y secretan insulina; las alfa (15–20%) periféricas secretan glucagón; las delta (5–15%) somatostatina; las PP polipéptido pancreático.",
    whyNot:
      "15–20% periféricas secretando glucagón describe a las alfa, no a las beta. 5–15% periféricas con somatostatina son las delta. 5% central con gastrina no corresponde al islote pancreático.",
    keyPoint: "Beta = 60–70%, centro, insulina.",
  },
  "h-q9_5": {
    mechanism:
      "En los islotes: células A (alfa, 15–20%, periferia) secretan glucagón (glucogenólisis y gluconeogénesis al subir la glucosa baja); células D (delta, 5–15%) secretan somatostatina, que inhibe paracrinamente a alfa y beta y a la secreción exocrina.",
    whyNot:
      "Invertir (A insulina, D glucagón) contradice la nomenclatura clásica. A no secreta somatostatina ni D insulina. A no secreta secretina ni D CCK: esas son hormonas intestinales.",
    keyPoint: "A = glucagón · B = insulina · D = somatostatina.",
  },
  "h-q9_6": {
    mechanism:
      "La polaridad tintorial del ácino refleja su función: base morada = RER abundante (síntesis); punta roja = gránulos de cimógeno (proenzimas); centro pálido = células centroacinosas del conducto intercalar. Es el sello de una glándula serosa exocrina.",
    whyNot:
      "La base no es de lípidos ni glucógeno ni melanina: es RER basófilo. La punta no es insulina (islotes) ni bilis (hígado) ni queratina (epidermis). El centro pálido no es un vaso: son células del conducto.",
    keyPoint: "Base morada = RER; punta roja = cimógeno; centro pálido = centroacinosas.",
  },
  "h-q9_7": {
    mechanism:
      "En H&E el islote de Langerhans es un cúmulo redondeado mucho más pálido de cordones celulares con capilares fenestrados, sin conductos excretores; los acinos exocrinos son oscuros y bicoles (base basófila, ápice eosinófilo). Las «islas» claras sobre el mar oscuro son inconfundibles.",
    whyNot:
      "El islote no está lleno de coloide rosado (eso es tiroides). Los acinos no son pálidos: son oscuros y bicoles. El islote no tiene placas de cartílago hialino (eso es tráquea).",
    keyPoint: "Islote = isla pálida sin conductos; acinos = mar oscuro bicolor.",
  },
  "h-q9_8": {
    mechanism:
      "El páncreas se distingue de la parótida por dos hallazgos: células centroacinosas dentro de los acinos e islotes de Langerhans; además carece de conductos estriados muy evidentes y de adipocitos abundantes, que la parótida sí tiene. Ambos son glándulas serosas similares en H&E, por eso la discriminación se hace por esos detalles.",
    whyNot:
      "Las caliciformes y vellosidades son intestinales: ninguna glándula serosa las tiene. Los conductos estriados eosinófilos son justamente de la parótida. Los cuerpos de Hassall son tímicos y los megacariocitos medulares.",
    keyPoint: "Páncreas: centroacinosas + islotes. Parótida: conductos estriados + adipocitos.",
  },
  "h-q9_9": {
    mechanism:
      "Las enzimas pancreáticas se secretan como cimógenos inactivos (con inhibidores de tripsina intracelulares) para evitar la autodigestión; solo en el duodeno la enterocinasa (enteropeptidasa) del borde en cepillo convierte el tripsinógeno en tripsina, que activa en cascada a los demás. Si la activación ocurre dentro del páncreas, se desata pancreatitis aguda.",
    whyNot:
      "No facilita la absorción directa por vesículas de las proenzimas: se activan en la luz. No atraviesan la barrera hematoencefálica. No aumenta la acidez: el jugo pancreático es alcalino (bicarbonato).",
    keyPoint: "Cimógenos = seguridad anti-autodigestión; la enterocinasa duodenal enciende la tripsina.",
  },
  "h-q9_10": {
    mechanism:
      "La secretina, liberada por células S duodenales ante el quimo ácido, actúa sobre células centroacinares y ductales para producir un jugo abundante y alcalino (HCO3− + agua) que neutraliza el ácido en el duodeno. La CCK actúa sobre los acinos para las enzimas.",
    whyNot:
      "La insulina beta inhibe el glucagón, no estimula el bicarbonato del ácino. La gastrina acidifica el estómago (no el páncreas). La aldosterona reabsorbe sodio en el riñón.",
    keyPoint: "Secretina → centroacinosas/ductos → HCO3− y agua.",
  },
  "h-q9_11": {
    trap: "La pancreatitis no es una infección ni un problema de islotes: es autodigestión por activación prematura del tripsinógeno dentro del páncreas.",
    mechanism:
      "La obstrucción biliar o el alcohol activan prematuramente el tripsinógeno a tripsina dentro de los acinos/conductos, que activa en cascada a quimotripsinógeno, fosfolipasa A2 y elastasa: digieren el propio parénquima, con inflamación, edema, necrosis grasa y riesgo de hemorragia. Es autodigestión, no infección primaria.",
    whyNot:
      "Los islotes no secretan enzimas digestivas: son endocrinos. Las centroacinares no dejan de secretar como causa: el problema es alveolar. La amilasa no convierte ácido en traumatizante: es una enzima que solo se eleva como marcador.",
    keyPoint: "Pancreatitis = tripsina activada dentro del páncreas → autodigestión en cascada.",
  },
  "h-q9_12": {
    trap: "La insulina no difunde: se secreta por exocitosis tras un mecanismo eléctrico dependiente de ATP. Y la glucosa no bloquea la glucólisis: la alimenta.",
    mechanism:
      "Mecanismo estímulo-secreción de la célula beta: la glucosa entra por GLUT2, se metaboliza y eleva el ATP; el ATP cierra los canales de K+ sensibles a ATP (K_ATP), la membrana se despolariza, se abren canales de Ca2+ dependientes de voltaje y el Ca2+ entra y dispara la exocitosis de insulina. Las sulfonilureas cierran el K_ATP directamente (por eso hipoglucemian).",
    whyNot:
      "La insulina no sale por difusión simple: es exocitosis. La glucosa no bloquea la glucólisis: aumenta el ATP. La secretina duodenal no destruye células beta.",
    keyPoint: "Glucosa → GLUT2 → ATP↑ → cierra K_ATP → despolariza → Ca2+ → exocitosis de insulina.",
  },
  "h-q10_1": {
    mechanism:
      "La vesícula absorbe ~90% del agua de la bilis hepática, concentrando 10 veces las sales biliares, el colesterol y la bilirrubina. Su epitelio cilíndrico simple con acuaporinas y ATPasa transporta Na+ y Cl− con agua por ósmosis.",
    whyNot:
      "50%/2× o 20%/5× subestiman el efecto. No se limita a secretar moco: reabsorbe agua activamente. La concentración de solutos biliares es 10×.",
    keyPoint: "Vesícula: extrae 90% del agua → bilis 10× más concentrada.",
  },
  "h-q10_2": {
    mechanism:
      "La mucosa vesicular es epitelio cilíndrico simple con microvellosidades cortas, acuaporinas AQP1 y AQP8 (apical y basolateral) y ATPasa en membranas laterales que transportan Na+, Cl− y agua para concentrar la bilis.",
    whyNot:
      "El plano estratificado es de esófago/piel. El de transición es urinario (no vesicular). El cúbico ciliado con bomba de H+ no describe la mucosa biliar.",
    keyPoint: "Bilis concentrada por epitelio cilíndrico simple con AQP1/8 y ATPasa de Na+/Cl−.",
  },
  "h-q10_3": {
    mechanism:
      "Los senos de Rokitansky-Aschoff son invaginaciones profundas de la mucosa que se extienden dentro de la capa muscular de la vesícula biliar: visibles sobre todo en la inflamación crónica. Las criptas de Lieberkühn son intestinales, los conductos de Hering hepáticos y las placas de Peyer ileales.",
    whyNot:
      "Las criptas de Lieberkühn son del intestino, no de la vesícula. Los conductos de Hering conectan canalículos con conductillos hepáticos. Las placas de Peyer son del íleon. La invaginación mucosa–muscular de la vesícula es el seno de Rokitansky-Aschoff.",
    keyPoint: "Rokitansky-Aschoff = mucosa biliar invaginada en la muscular (frecuente en colecistitis crónica).",
  },
  "h-q10_4": {
    mechanism:
      "La vesícula tiene adventicia donde su tejido conectivo se une al parénquima hepático (la cara adherida, sin peritoneo) y serosa (mesotelio) en la superficie libre peritoneal. Es la misma ley de las vísceras: peritoneo solo donde hay superficie libre.",
    whyNot:
      "Decir serosa en toda la cara adherida invierte la realidad. No carece de capa muscular (tiene muscular externa). La mucosa no se continúa directo con el hilio hepático: el conducto cístico conecta la luz.",
    keyPoint: "Adventicia en la cara pegada al hígado; serosa en la cara libre peritoneal.",
  },
  "h-q10_5": {
    mechanism:
      "La vesícula tiene solo mucosa (epitelio + lámina propia), muscular externa y adventicia/serosa: le faltan la muscular de la mucosa y la submucosa del tubo digestivo típico (4 capas). Esa ausencia explica que sus pliegues mucosos profundos lleguen a la muscular (senos de Rokitansky-Aschoff).",
    whyNot:
      "La mucosa sí existe (epitelio cilíndrico). La muscular externa existe. Adventicia/serosa existen. Lo que falta es muscular de la mucosa y submucosa.",
    keyPoint: "Vesícula = mucosa + muscular externa + adventicia/serosa: SIN muscular de la mucosa ni submucosa.",
  },
  "h-q10_6": {
    mechanism:
      "Al no tener muscular de la mucosa ni submucosa, la mucosa vesicular forma pliegues altos y divertículos profundos que se hunden en la muscular externa: los senos de Rokitansky-Aschoff. Las glándulas de Brunner son duodenales, las vellosidades intestinales y los corpúsculos de Hassall tímicos.",
    whyNot:
      "Las glándulas de Brunner son del duodeno, no de la vesícula. El vaso quilífero central pertenece a la vellosidad del intestino delgado. Los corpúsculos de Hassall son del timo. Lo señalado en la vesícula son los senos de Rokitansky-Aschoff.",
    keyPoint: "Sin submucosa ni muscular mucosa → senos de Rokitansky-Aschoff.",
  },
  "h-q10_7": {
    mechanism:
      "Aunque ambas tienen epitelio cilíndrico simple, la vesícula NO tiene células caliciformes (típicas del intestino), NO tiene muscular de la mucosa ni submucosa, y sus pliegues altos parecen puentes anastomosados. Esas tres diferencias la identifican.",
    whyNot:
      "La vesícula no tiene placas de Peyer ni células caliciformes: eso es del intestino. El intestino sí tiene caliciformes. La vesícula no tiene epitelio plano estratificado.",
    keyPoint: "Vesícula vs intestino: sin caliciformes, sin muscular de la mucosa ni submucosa, pliegues anastomosados.",
  },
  "h-q10_8": {
    mechanism:
      "La colecistoquinina (CCK), secretada por células enterocromafines I del duodeno ante lípidos y aminoácidos, contrae la muscular externa de la vesícula y relaja el esfínter de Oddi: así se vierte bilis concentrada (10×) al duodeno cuando llega grasa.",
    whyNot:
      "La calcitonina es tiroidea (baja calcio). La eritropoyetina es renal. La melatonina es pineal. Ninguna participa en la contracción vesicular postprandial.",
    keyPoint: "CCK = contrae vesícula + relaja Oddi (tras comida grasa).",
  },
  "h-q10_9": {
    mechanism:
      "Los senos de Rokitansky-Aschoff son divertículos profundos del epitelio mucoso hacia la muscular externa, frecuentes en la inflamación crónica. La concentración biliar ocurre porque los colangiocitos bombean activamente Na+ y Cl− a los espacios intercelulares laterales, y el agua sigue por ósmosis por las acuaporinas.",
    whyNot:
      "Las criptas de Lieberkühn son intestinales. Las de Brunner don duodenales. Los cuerpos de Hassall son tímicos. Las invaginaciones profundas de la vesícula son los senos de Rokitansky-Aschoff.",
    keyPoint: "Senos de Rokitansky-Aschoff = divertículos mucosos; el bombeo de Na+/Cl− arrastra agua.",
  },
  "h-q10_10": {
    mechanism:
      "La vesícula carece de muscular de la mucosa y submucosa porque su mucosa descansa directamente sobre la capa fibromuscular (una arquitectura simple). Concentra la bilis porque el epitelio cilíndrico bombea Na+ a los espacios intercelulares laterales, arrastrando Cl− y agua por ósmosis (acuaporinas), con ATPasa en las membranas laterales.",
    whyNot:
      "No tiene células caliciformes que absorban: su epitelio carece de ellas. Los senos de Rokitansky-Aschoff no secretan ácidos: son invaginaciones. El esfínter de Oddi no permanece siempre abierto: se contrae y relaja.",
    keyPoint: "Mucosa directo sobre fibromuscular + bombeo de Na+ → bilis concentrada.",
  },
  "h-q10_11": {
    trap: "El cálculo no lo forman células epiteliales descamadas ni el colesterol que produce la vesícula: es precipitación de colesterol sobresaturado en la bilis, y el cólico es contracción contra el cálculo enclavado.",
    mechanism:
      "Los cálculos de colesterol se forman cuando la bilis se sobresatura de colesterol respecto a sales biliares y lecitina (por exceso de secreción de colesterol, déficit de sales o estasis vesicular): precipitan cristales que crecen. Tras la comida grasa, la CCK contrae la vesícula contra el cálculo enclavado en el cístico: dolor (cólico biliar).",
    whyNot:
      "El epitelio plano estratificado no forma cálculos. La secretina no cierra el Oddi de forma permanente. La vesícula no fabrica colesterol como causa principal: lo concentra y precipita de la bilis hepática.",
    keyPoint: "Bilis sobresaturada de colesterol → cristales; CCK contrae vesícula contra cálculo → cólico.",
  },
  "h-q10_12": {
    trap: "No le faltan vasos ni lámina propia: le faltan muscular de la mucosa, submucosa y glándulas mucosas (salvo en el cuello).",
    mechanism:
      "La pared vesicular tiene mucosa (epitelio cilíndrico simple con microvellosidades + lámina propia), capa fibromuscular y adventicia/serosa: sin muscular de la mucosa, sin submucosa y en gran parte sin glándulas mucosas salvo en el cuello (donde existen glándulas mucosas). En la muscular pueden verse senos de Rokitansky-Aschoff.",
    whyNot:
      "No carece de epitelio cilíndrico simple ni de cartílago (no lo tiene normalmente). No carece de vasos sanguíneos: la adventicia y lámina propia están vascularizadas. No tiene placas de Peyer.",
    keyPoint: "Vesícula: sin muscular de la mucosa, sin submucosa y sin glándulas (salvo en el cuello).",
  },
};
