import type { SystemExtra } from "./merge";

export const sentidosExtra: SystemExtra = {
  guide: {
    title: "Guía de estudio: órganos de los sentidos",
    what: "Los órganos de los sentidos transforman la energía del ambiente —luz, sonido, sustancias químicas y posición de la cabeza— en señales nerviosas que el encéfalo interpreta. El ojo convierte la luz en impulsos del nervio óptico, el oído transforma vibraciones en impulsos del nervio vestibulococlear y comparte con el equilibrio su laberinto, mientras el gusto y el olfato detectan moléculas disueltas o volátiles.",
    why: "Casi todos los problemas sensoriales se explican por la anatomía y la fisiología: una opacidad del cristalino causa catarata, un fallo de drenaje del humor acuoso causa glaucoma y una lesión del oído interno o del nervio causa hipoacusia neurosensorial o vértigo. Dominar la vía visual y la vía coclear permite localizar lesiones por el patrón de pérdida de campo o de audición.",
    how: "En el ojo, la córnea y el cristalino enfocan la luz sobre la retina, donde conos y bastones la transducen; la señal sigue por células bipolares y ganglionares, cruza en el quiasma y llega a la corteza occipital. En el oído, el tímpano y los huesecillos llevan la vibración a la ventana oval, la perilinfa mueve la membrana basilar y las células ciliadas del órgano de Corti excitan el nervio coclear; los canales semicirculares, el utrículo y el sáculo informan de la posición de la cabeza. El gusto y el olfato usan receptores químicos que proyectan por los nervios craneales VII, IX y X y por el bulbo olfatorio.",
    traps:
      "Confundir la cóclea (audición) con el aparato vestibular (equilibrio), creer que la luz despolariza a los fotorreceptores (los hiperpolariza), pensar que el humor acuoso lo produce la retina o que el cristalino es vascular, y olvidar que el estribo se apoya en la ventana oval mientras la trompa faringotimpánica ventila el oído medio.",
    keyRule:
      "Miopía = imagen antes de la retina y se corrige con lente bicóncava; hipermetropía = imagen detrás de la retina y se corrige con lente convexa. En el oído, la hipoacusia de conducción da Rinne negativo y Weber hacia el oído enfermo; la neurosensorial da Rinne positivo y Weber hacia el oído sano.",
    clinical:
      "El examen de un paciente con queja sensorial es localizador: agudeza visual, campimetría y fondo de ojo para la vía visual; otoscopia, Rinne-Weber y audiometría para la audición; maniobras posicionales como Dix-Hallpike para el vértigo. Las banderas rojas —pérdida súbita de visión o de audición, diplopía y vértigo con signos neurológicos— obligan a derivar de inmediato.",
  },
  physiology:
    "El ojo es un sistema óptico: la córnea aporta cerca de dos tercios de la potencia refractaria (unas 43 dioptrías) y el cristalino, ajustable, el resto; para ver de cerca el músculo ciliar se contrae por vía parasimpática (nervio oculomotor), se relaja la zónula y el cristalino se abomba (acomodación). En la miopía el globo es demasiado largo o la córnea demasiado curva y los rayos enfocan antes de la retina (se corrige con lente bicóncava); en la hipermetropía el globo es corto y enfocan detrás (lente convexa); el astigmatismo resulta de una curvatura desigual de la córnea o del cristalino. La luz activa la rodopsina de los bastones (retinal más opsina), que por transducina activa la fosfodiesterasa, reduce el GMPc, cierra canales de sodio y calcio y hace que el fotorreceptor se hiperpolarice y libere menos glutamato; los conos, con opsinas sensibles al rojo, al verde y al azul, dan color y agudeza en la fóvea, y los bastones, muy sensibles, permiten la visión en penumbra. La adaptación a la luz y a la oscuridad depende de la regeneración de fotopigmentos y de la vitamina A; el campo visual se proyecta de forma invertida y cruzada: la retina nasal cruza en el quiasma, la vía sigue por la cintilla óptica hasta el cuerpo geniculado lateral y de ahí, por las radiaciones ópticas, a la corteza occipital.\n\nEl sonido se conduce por el conducto auditivo externo hasta el tímpano, y la cadena martillo-yunque-estribo lo transmite a la ventana oval con una ganancia de presión que compensa la diferencia de impedancia entre el aire y el líquido coclear; el movimiento genera ondas en la perilinfa que desplazan la membrana basilar y activan el órgano de Corti. Las células ciliadas internas, inclinadas contra la membrana tectoria, abren canales de potasio, se despolarizan, liberan glutamato y excitan las neuronas del ganglio espiral; las externas amplifican el estímulo y afinan la respuesta. La membrana basilar es estrecha y rígida en la base (frecuencias agudas) y ancha y flexible en el ápice (graves), y esa tonotopía se conserva en el nervio coclear, los núcleos cocleares, el colículo inferior, el cuerpo geniculado medial y la corteza auditiva temporal. El equilibrio usa los canales semicirculares, que detectan aceleración angular por el flujo de endolinfa que desvía la cúpula de la cresta ampular, y el utrículo y el sáculo, cuyas máculas con otolitos detectan gravedad y aceleración lineal; sus señales van por el nervio vestibular y se integran con la visión y la propiocepción. El gusto se inicia en los botones gustativos (células receptoras para dulce, salado, ácido, amargo y umami) que activan los nervios facial, glosofaríngeo y vago, y el olfato en las neuronas bipolares del epitelio olfatorio, cuyos axones cruzan la lámina cribosa hacia el bulbo olfatorio y se proyectan a la corteza olfatoria y al sistema límbico sin pasar por el tálamo.",
  mnemonics: [
    {
      title: "Capas de la pared del ojo",
      code: "F-V-N · «Fibra, Vaso, Neurona»",
      detail:
        "De fuera hacia dentro: capa Fibrosa (córnea y esclera), capa Vascular o úvea (coroides, cuerpo ciliar e iris) y capa Neural (retina).",
    },
    {
      title: "Células de la retina",
      code: "HA-BI-GA",
      detail:
        "Horizontales y Amacrinas modulan, Bipolares conectan y Ganglionares son la salida (sus axones forman el nervio óptico). Los fotorreceptores (conos y bastones) son la entrada y la luz atraviesa todas las capas antes de llegar a ellos.",
    },
    {
      title: "Cámaras del ojo",
      code: "A-P-V · «Antes, Posterior, Vítrea»",
      detail:
        "Cámara anterior (entre córnea e iris), cámara posterior (entre iris y cristalino) y cámara vítrea (detrás del cristalino). El humor acuoso llena las dos primeras; el humor vítreo ocupa la cámara vítrea.",
    },
    {
      title: "Huesecillos del oído medio",
      code: "M-Y-E · «Mi Yegua Escucha»",
      detail:
        "De lateral a medial: Martillo (unido al tímpano), Yunque y Estribo, cuya base se apoya en la ventana oval para transmitir la vibración a la cóclea.",
    },
  ],
  anatomia: [
    {
      term: "Anexos del ojo y músculos extraoculares",
      essential:
        "Seis músculos extraoculares mueven el globo: los rectos superior, inferior, medial y lateral y los oblicuos superior e inferior. La conjuntiva tapiza los párpados y la esclera anterior, y el aparato lagrimal produce y drena la lágrima.",
      detail:
        "El recto lateral es inervado por el abducens (VI), el oblicuo superior por el troclear (IV) y los demás por el oculomotor (III), que también aporta las fibras parasimpáticas para el esfínter pupilar y el músculo ciliar. La glándula lagrimal, en la fosa lagrimal superolateral, drena por conductillos al fórnix y la lágrima llega al meato nasal inferior por el conducto nasolagrimal.",
      why: "Las parálisis de los nervios craneales III, IV y VI se localizan por el movimiento que falla y la dirección en que se desvía el ojo; además, el conducto nasolagrimal explica por qué llorar produce rinorrea.",
      how: "Los rectos se insertan en el meridiano que mueven (medial: aducción; lateral: abducción; superior: elevación; inferior: depresión) y los oblicuos producen torsión además de elevación o depresión.",
      trap: "El oblicuo superior es inervado por el IV, no por el III, aunque comparta con los rectos su acción vertical; y el recto lateral lo inerva el VI, no el III.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      term: "Pabellón auricular y conducto auditivo externo",
      essential:
        "El pabellón auricular capta y ayuda a localizar el sonido, y el conducto auditivo externo lo conduce hasta la membrana timpánica. En el adulto el conducto mide unos 2.5 cm, tiene forma de S y presenta un tercio lateral cartilaginoso y dos tercios mediales óseos.",
      detail:
        "El pabellón está formado por una lámina de cartílago elástico cubierta de piel; la porción cartilaginosa del conducto tiene glándulas ceruminosas y sebáceas que producen el cerumen protector. La membrana timpánica, situada en el extremo medial y ligeramente inclinada, separa el oído externo del oído medio.",
      why: "Conocer la curva del conducto y la inclinación del tímpano permite hacer una otoscopia adecuada y distinguir la otitis externa, que duele al mover el pabellón, de la otitis media.",
      how: "La porción cartilaginosa continúa al pabellón: traccionar el pabellón hacia arriba y atrás en el adulto —y hacia abajo y atrás en el lactante— endereza el conducto y deja ver la membrana timpánica.",
      trap: "El conducto no es recto ni totalmente óseo: el tercio lateral es cartilaginoso y móvil, y la dirección de tracción en el niño es opuesta a la del adulto.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
  ],
  histologia: [
    {
      term: "Cristalino, cuerpo ciliar y humor acuoso",
      essential:
        "El cristalino es una lente avascular formada por cápsula, epitelio anterior y fibras derivadas de ese epitelio. El cuerpo ciliar produce el humor acuoso y, mediante las fibras zonulares, sostiene y ajusta el cristalino.",
      detail:
        "En la zona ecuatorial del cristalino las células epiteliales se dividen, se alargan, sintetizan cristalinas y pierden el núcleo para formar las fibras, que se compactan progresivamente hacia el centro (núcleo del cristalino). Los procesos ciliares, con epitelio cúbico doble, secretan el humor acuoso que llena la cámara posterior, cruza la pupila y drena por la malla trabecular hacia el seno venoso de la esclera.",
      why: "El cristalino y la córnea son avasculares y dependen del humor acuoso para nutrirse; el desequilibrio entre producción y drenaje eleva la presión intraocular y daña el nervio óptico.",
      how: "El músculo ciliar cambia la tensión de la zónula: al contraerse por vía parasimpática, la zónula se relaja, el cristalino se abomba y el ojo enfoca de cerca.",
      trap: "El humor acuoso se forma en los procesos ciliares, no en el cristalino ni en la retina; y las fibras del cristalino no son fibroblastos, sino células epiteliales modificadas.",
      source: "Ross 8e, cap. 24 (p. 961)",
    },
    {
      term: "Máculas y crestas ampulares",
      essential:
        "Las máculas del utrículo y el sáculo tienen células ciliadas cubiertas por la membrana otolítica con otolitos; las crestas ampulares de los canales semicirculares tienen células ciliadas cubiertas por la cúpula.",
      detail:
        "El epitelio sensorial de ambas está formado por células ciliadas tipo I (en forma de frasco, rodeadas por una terminación aferente en cáliz) y tipo II (cilíndricas, con varias terminaciones) y células de sostén; los cilios proyectan hacia la capa gelatinosa. La membrana otolítica contiene cristales de carbonato de calcio (otolitos) que le dan peso, mientras que la cúpula es una masa gelatinosa que se extiende hasta el techo de la ampolla.",
      why: "La inercia de la endolinfa mueve la cúpula durante las rotaciones y el peso de los otolitos desplaza la membrana otolítica con la gravedad; así se distingue la aceleración angular de la lineal.",
      how: "La inclinación de los cilios hacia el cinocilio abre canales de potasio (la endolinfa es rica en potasio), la célula se despolariza, libera glutamato y excita la neurona del ganglio vestibular.",
      trap: "La cúpula no contiene otolitos: los otolitos están en la membrana otolítica de las máculas. Confundirlos lleva a atribuir la gravedad a los canales semicirculares.",
      source: "Ross 8e, cap. 25 (p. 999)",
    },
  ],
  fisiologia: [
    {
      term: "Acomodación y errores de refracción",
      essential:
        "La córnea aporta cerca de dos tercios de la potencia refractaria del ojo (unas 43 dioptrías) y el cristalino, ajustable, el resto. La acomodación es el aumento de la curvatura del cristalino para enfocar objetos cercanos.",
      detail:
        "Para ver de cerca, el músculo ciliar se contrae por estimulación parasimpática (nervio oculomotor), se relaja la zónula y el cristalino se abomba; para ver de lejos, el músculo se relaja y la zónula lo tensa y aplana. En la miopía la imagen cae delante de la retina (globo largo o córnea curva) y se corrige con lente bicóncava; en la hipermetropía cae detrás (globo corto) y se corrige con lente convexa; el astigmatismo por curvatura irregular se corrige con lentes cilíndricas.",
      why: "Explica por qué el miope ve bien de cerca y el hipermétrope debe acomodar, y por qué la presbicia aparece con la edad aunque el error refractario no cambie.",
      how: "El poder refractario se mide en dioptrías (inverso de la distancia focal en metros); la acomodación requiere que el cristalino conserve elasticidad, que se pierde con la edad.",
      trap: "La miopía se corrige con lente bicóncava (divergente) y la hipermetropía con convexa (convergente), nunca al revés.",
      source: "Guyton 12e, unidad X",
    },
    {
      term: "Fototransducción y adaptación visual",
      essential:
        "En la oscuridad los fotorreceptores tienen canales de sodio abiertos (corriente oscura) y liberan glutamato; la luz activa la rodopsina, reduce el GMPc, cierra esos canales y los hiperpolariza.",
      detail:
        "El retinal se isomeriza con la luz y activa a la transducina, que activa la fosfodiesterasa del GMPc; al disminuir el GMPc se cierran los canales de sodio y calcio, la célula se hiperpolariza y libera menos glutamato, lo que modula a las células bipolares. Los bastones contienen rodopsina, son muy sensibles pero no distinguen color; los conos tienen opsinas sensibles a longitudes de onda corta (azul), media (verde) y larga (rojo).",
      why: "Es la base de la visión nocturna, del daltonismo y de la ceguera por déficit de vitamina A, necesaria para regenerar el retinal.",
      how: "La adaptación a la luz reduce la concentración de fotopigmento y el calcio intracelular; la adaptación a la oscuridad depende de la regeneración lenta de la rodopsina y de la dilatación pupilar.",
      trap: "La luz no despolariza al fotorreceptor: lo hiperpolariza. El potencial de acción aparece después, en las células ganglionares, cuyos axones forman el nervio óptico.",
      source: "Guyton 12e, unidad X",
    },
  ],
  clinical: [
    "Retinopatía diabética: la hiperglucemia crónica daña pericitos y capilares de la retina; la forma no proliferativa muestra microaneurismas y hemorragias, y la proliferativa, neovascularización que puede causar hemorragia vítrea y desprendimiento de retina. Es una de las principales causas de ceguera evitable en adultos.",
    "Vértigo posicional paroxístico benigno: otolitos desprendidos del utrículo migran a un canal semicircular, casi siempre el posterior, y causan vértigo breve con los cambios de posición; se confirma con la maniobra de Dix-Hallpike y se trata con la maniobra de Epley.",
    "Rinne y Weber: en la hipoacusia de conducción el Rinne es negativo en el oído afectado y el Weber se lateraliza hacia ese oído; en la neurosensorial el Rinne es positivo y el Weber se lateraliza hacia el oído sano.",
  ],
  questions: [
    {
      id: "sen-q7",
      subject: "anatomia",
      level: "repaso",
      q: "¿Cuál de los músculos extraoculares es inervado por el nervio troclear (IV)?",
      options: [
        "Recto medial",
        "Oblicuo superior",
        "Recto lateral",
        "Oblicuo inferior",
      ],
      answer: 1,
      explanation:
        "El nervio troclear (IV) inerva solo el oblicuo superior, que mueve el ojo hacia abajo y adentro y lo rota internamente. El recto lateral lo inerva el abducens (VI), y los rectos medial, superior e inferior más el oblicuo inferior dependen del oculomotor (III).",
      simple:
        "Regla LR6 SO4: el recto Lateral va por el VI, el oblicuo Superior por el IV y el resto por el III.",
      why: "El patrón de parálisis oculomotora se localiza según qué movimiento falla y hacia dónde se desvía el ojo.",
      trap: "El oblicuo superior depende del IV aunque su acción sea bajar el ojo; el oblicuo inferior sí pertenece al III.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      id: "sen-q8",
      subject: "anatomia",
      level: "examen",
      q: "Durante una otoscopia en un adulto, ¿en qué dirección se debe traccionar el pabellón auricular para alinear el conducto auditivo externo?",
      options: [
        "Hacia abajo y adelante",
        "Hacia abajo y atrás",
        "Hacia arriba y adelante",
        "Hacia arriba y atrás",
      ],
      answer: 3,
      explanation:
        "En el adulto el conducto auditivo externo es una curva en S de unos 2.5 cm, con un tercio lateral cartilaginoso y dos tercios mediales óseos; traccionar el pabellón hacia arriba y atrás lo endereza. En el lactante, con conducto más corto y horizontal, la tracción es hacia abajo y atrás.",
      simple:
        "En el adulto se lleva el pabellón hacia arriba y atrás; en el niño pequeño, hacia abajo y atrás.",
      why: "Sin enderezar el conducto, el espéculo golpea la pared y no se visualiza el tímpano.",
      trap: "La tracción no es hacia adelante, y en el niño la dirección se invierte respecto al adulto.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      id: "sen-q9",
      subject: "histologia",
      level: "repaso",
      q: "¿Qué estructura del ojo produce el humor acuoso y ajusta la forma del cristalino mediante las fibras zonulares?",
      options: [
        "El cuerpo ciliar",
        "La coroides",
        "El epitelio pigmentario de la retina",
        "La cápsula del cristalino",
      ],
      answer: 0,
      explanation:
        "El cuerpo ciliar tiene dos funciones: los procesos ciliares, con epitelio cúbico doble, secretan el humor acuoso, y el músculo ciliar cambia la tensión de las fibras zonulares y con ella la curvatura del cristalino. La coroides nutre la retina externa y la cápsula del cristalino es una membrana basal gruesa que no modifica su forma.",
      simple:
        "El cuerpo ciliar es a la vez el grifo del humor acuoso y el músculo de enfoque del cristalino.",
      why: "El humor acuoso nutre la córnea y el cristalino, que son avasculares, y mantiene la presión intraocular.",
      trap: "El humor acuoso no lo produce la retina; su vía de drenaje es la malla trabecular hacia el seno venoso de la esclera.",
      source: "Ross 8e, cap. 24 (p. 961)",
    },
    {
      id: "sen-q10",
      subject: "histologia",
      level: "examen",
      q: "¿Qué elemento del cristalino origina las fibras del cristalino a lo largo de toda la vida?",
      options: [
        "Los fibroblastos de la cápsula",
        "Las células del epitelio pigmentario",
        "El epitelio anterior, cuyas células se alargan y pierden el núcleo en la zona ecuatorial",
        "Los pericitos de los vasos hialoideos",
      ],
      answer: 2,
      explanation:
        "El cristalino es avascular y está formado por una cápsula, un epitelio anterior cúbico y fibras derivadas de ese epitelio. En la zona ecuatorial las células epiteliales se dividen, se alargan, sintetizan cristalinas y pierden el núcleo y los organelos para convertirse en fibras, que se compactan en el centro (núcleo del cristalino).",
      simple:
        "El epitelio anterior es la fábrica de fibras: en el ecuador se alarga, pierde el núcleo y se vuelve fibra transparente.",
      why: "Las fibras del centro son las más antiguas, por lo que la opacidad del núcleo explica la catarata senil nuclear.",
      trap: "El cristalino no tiene vasos ni fibroblastos: la cápsula es una membrana basal, no un tejido fibroso.",
      source: "Ross 8e, cap. 24 (p. 961)",
    },
    {
      id: "sen-q11",
      subject: "fisiologia",
      level: "repaso",
      q: "¿Qué evento ocurre en un fotorreceptor cuando la luz activa la rodopsina?",
      options: [
        "Aumenta el GMPc y se abren los canales de sodio",
        "Disminuye el GMPc, se cierran los canales de sodio y calcio y la célula se hiperpolariza",
        "La célula se despolariza y libera más glutamato",
        "Se activa la fosfodiesterasa y aumenta la entrada de calcio",
      ],
      answer: 1,
      explanation:
        "La luz isomeriza el retinal y activa la rodopsina, que activa a la transducina (proteína G) y a la fosfodiesterasa del GMPc. Al caer el GMPc se cierran los canales de sodio y calcio que estaban abiertos en la oscuridad, el fotorreceptor se hiperpolariza y libera menos glutamato, lo que modula a las células bipolares.",
      simple:
        "A oscuras el fotorreceptor libera glutamato; la luz lo hiperpolariza y baja esa señal.",
      why: "Es la única cascada sensorial en la que el estímulo disminuye la señal del receptor.",
      trap: "La luz no despolariza al fotorreceptor: lo hiperpolariza al reducir el GMPc; el potencial de acción nace después, en la célula ganglionar.",
      source: "Guyton 12e, unidad X",
    },
    {
      id: "sen-q12",
      subject: "fisiologia",
      level: "examen",
      q: "¿Por qué la miopía se corrige con una lente bicóncava?",
      options: [
        "Porque el globo es corto y la imagen cae detrás de la retina",
        "Porque el globo es corto y la imagen cae delante de la retina",
        "Porque el cristalino pierde elasticidad con la edad",
        "Porque el globo es largo o la córnea muy curva, los rayos convergen antes de la retina y la lente divergente los desplaza hacia atrás",
      ],
      answer: 3,
      explanation:
        "En la miopía el poder refractario es excesivo para la longitud del globo (globo largo o córnea demasiado curva) y la imagen se forma delante de la retina; una lente bicóncava diverge los rayos y la lleva hacia atrás. La hipermetropía es lo contrario (globo corto, imagen detrás de la retina) y se corrige con lente convexa.",
      simple:
        "El miope tiene exceso de potencia: se le resta con lente bicóncava. El hipermétrope tiene déficit: se le suma con lente convexa.",
      why: "Distinguir el tipo de error refractario define la lente y el sitio donde enfoca la imagen.",
      trap: "La presbicia no es miopía: es pérdida de acomodación por endurecimiento del cristalino, con error refractario para lejos sin cambios.",
      source: "Guyton 12e, unidad X",
    },
    {
      id: "sen-q13",
      subject: "fisiologia",
      level: "examen",
      q: "¿Qué estructura detecta la aceleración angular de la cabeza y cómo lo hace?",
      options: [
        "Las crestas ampulares de los canales semicirculares, por el flujo de endolinfa que desvía la cúpula",
        "Las máculas del utrículo y el sáculo, por el peso de los otolitos",
        "La membrana basilar de la cóclea, por las ondas de perilinfa",
        "Los conductos semicirculares, por la vibración del estribo en la ventana oval",
      ],
      answer: 0,
      explanation:
        "Cada conducto semicircular tiene una dilatación, la ampolla, con una cresta de células ciliadas cubierta por una cúpula gelatinosa. Cuando la cabeza rota, la endolinfa se mueve por inercia, empuja la cúpula y desvía los cilios; las máculas del utrículo y el sáculo llevan otolitos y detectan gravedad y aceleración lineal.",
      simple:
        "Canales semicirculares = giros (aceleración angular); utrículo y sáculo = gravedad y arranques (aceleración lineal).",
      why: "El reflejo vestíbulo-ocular depende de estas señales para fijar la mirada durante el movimiento.",
      trap: "Los canales semicirculares no responden a la gravedad estática: eso corresponde a las máculas con otolitos.",
      source: "Guyton 12e, unidad X",
    },
    {
      id: "sen-q14",
      subject: "clinica",
      level: "clinico",
      q: "Un hombre de 62 años despierta con vértigo intenso que dura menos de un minuto y solo aparece al girar en la cama o mirar hacia arriba. El examen neurológico es normal y la audiometría no muestra déficit. ¿Cuál es el diagnóstico más probable?",
      options: [
        "Enfermedad de Ménière por aumento de endolinfa en el saco endolinfático",
        "Neuritis vestibular por inflamación del nervio vestibular",
        "Vértigo posicional paroxístico benigno por otolitos desprendidos en un canal semicircular",
        "Hipoacusia súbita por isquemia de la arteria auditiva interna",
      ],
      answer: 2,
      explanation:
        "El vértigo posicional paroxístico benigno ocurre cuando otolitos desprendidos de la mácula del utrículo migran a un canal semicircular, casi siempre el posterior. Al cambiar de posición, los otolitos desplazan la cúpula y provocan crisis breves de vértigo con náusea; se confirma con la maniobra de Dix-Hallpike y se trata con la maniobra de Epley.",
      simple:
        "Vértigo breve que se dispara al acostarse o girar en la cama: los otolitos flotan en un canal semicircular.",
      why: "Es la causa más común de vértigo y se resuelve con una maniobra de reposición, no con medicamentos.",
      trap: "La enfermedad de Ménière da vértigo espontáneo de minutos a horas con hipoacusia fluctuante y acúfeno, no crisis posicionales aisladas.",
      source: "Guyton 12e, unidad X",
    },
    {
      id: "sen-q15",
      subject: "clinica",
      level: "clinico",
      q: "En la exploración de un paciente con hipoacusia derecha, el Rinne es negativo en el oído derecho (conducción ósea mayor que aérea) y el Weber se lateraliza hacia el oído derecho. ¿Qué tipo de hipoacusia tiene?",
      options: [
        "Neurosensorial derecha",
        "De conducción derecha",
        "Neurosensorial izquierda",
        "De conducción izquierda",
      ],
      answer: 1,
      explanation:
        "En la hipoacusia de conducción el sonido no llega bien por vía aérea, pero el oído interno está íntegro: la conducción ósea supera a la aérea (Rinne negativo) y el Weber se lateraliza hacia el oído enfermo. En la neurosensorial ocurre lo contrario: Rinne positivo y Weber hacia el oído sano.",
      simple:
        "En la de conducción el oído enfermo gana el Weber y pierde el Rinne; en la neurosensorial el oído sano se queda con ambos.",
      why: "Rinne y Weber separan oído medio de oído interno y orientan el tratamiento y el estudio.",
      trap: "El Weber no siempre se lateraliza al oído que oye peor: va al enfermo en la de conducción y al sano en la neurosensorial.",
      source: "Guyton 12e, unidad X",
    },
    {
      id: "sen-q16",
      subject: "histologia",
      level: "examen",
      q: "¿Qué estructura contiene los otolitos y cuál es su función?",
      options: [
        "La cúpula de la cresta ampular; detecta la rotación de la cabeza",
        "La membrana tectoria del órgano de Corti; amplifica los sonidos agudos",
        "La membrana de Reissner; separa la endolinfa de la perilinfa",
        "La membrana otolítica de las máculas del utrículo y el sáculo; detecta gravedad y aceleración lineal",
      ],
      answer: 3,
      explanation:
        "Las máculas del utrículo y el sáculo están cubiertas por la membrana otolítica, una capa gelatinosa con cristales de carbonato de calcio (otolitos) sobre los cilios de las células ciliadas. El peso de los otolitos hace que la membrana se desplace con la gravedad y la aceleración lineal, inclinando los cilios; la cúpula es la estructura gelatinosa de las crestas ampulares.",
      simple:
        "Otolitos = piedritas sobre la membrana otolítica de utrículo y sáculo, sensores de gravedad y aceleración lineal.",
      why: "El desplazamiento anormal de otolitos explica el vértigo posicional paroxístico benigno.",
      trap: "La cúpula pertenece a la cresta ampular de los canales semicirculares y no contiene otolitos; la membrana tectoria pertenece al órgano de Corti.",
      source: "Ross 8e, cap. 25 (p. 999)",
    },
  ],
  flashcards: [
    {
      id: "sen-f7",
      subject: "anatomia",
      front: "Inervación de los músculos extraoculares",
      back: "VI: recto lateral. IV: oblicuo superior. III: rectos superior, medial e inferior, y oblicuo inferior.",
      detail:
        "Regla LR6 SO4: el resto es III, que también lleva fibras parasimpáticas al esfínter pupilar y al músculo ciliar.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      id: "sen-f8",
      subject: "anatomia",
      front:
        "¿Hacia dónde se tracciona el pabellón auricular en la otoscopia del adulto y del lactante?",
      back: "En el adulto hacia arriba y atrás; en el lactante hacia abajo y atrás.",
      detail:
        "El conducto adulto mide unos 2.5 cm y es una curva en S con un tercio lateral cartilaginoso y dos tercios mediales óseos.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      id: "sen-f9",
      subject: "histologia",
      front: "Componentes del cristalino y origen de sus fibras",
      back: "Cápsula, epitelio anterior y fibras; las fibras nacen del epitelio anterior en la zona ecuatorial, que se alarga y pierde el núcleo.",
      detail:
        "El cristalino es avascular y se nutre del humor acuoso y del humor vítreo; las fibras más antiguas quedan en el núcleo.",
      source: "Ross 8e, cap. 24 (p. 961)",
    },
    {
      id: "sen-f10",
      subject: "histologia",
      front: "¿Qué contiene la membrana otolítica y dónde se localiza?",
      back: "Una capa gelatinosa con otolitos de carbonato de calcio que cubre las máculas del utrículo y el sáculo.",
      detail:
        "Detecta gravedad y aceleración lineal; la cúpula, en cambio, cubre la cresta ampular de los canales semicirculares y detecta aceleración angular.",
      source: "Ross 8e, cap. 25 (p. 999)",
    },
    {
      id: "sen-f11",
      subject: "fisiologia",
      front: "Cascada de la fototransducción en el bastón",
      back: "Luz → rodopsina → transducina → fosfodiesterasa → caída de GMPc → cierre de canales de sodio y calcio → hiperpolarización → menos glutamato.",
      detail:
        "La vitamina A aporta el retinal necesario para regenerar el fotopigmento; su déficit causa ceguera nocturna.",
      source: "Guyton 12e, unidad X",
    },
    {
      id: "sen-f12",
      subject: "clinica",
      front:
        "Rinne y Weber en la hipoacusia de conducción frente a la neurosensorial",
      back: "Conducción: Rinne negativo en el oído afectado y Weber hacia el oído afectado. Neurosensorial: Rinne positivo y Weber hacia el oído sano.",
      detail:
        "La de conducción afecta oído externo o medio; la neurosensorial, células ciliadas o nervio vestibulococlear.",
      source: "Guyton 12e, unidad X",
    },
  ],
};
