import type { SystemModule } from "../../types";
import { withExtra } from "./merge.ts";
import { cardiovascularExtra } from "./cardiovascular.extra.ts";

export const cardiovascular: SystemModule = withExtra({
  id: "cardiovascular",
  name: "Sistema cardiovascular",
  short: "Corazón y vasos",
  emoji: "❤️",
  tagline:
    "La bomba que nunca descansa: cuatro cámaras, dos circuitos y una red de vasos.",
  anatomia: [
    {
      term: "Cámaras y válvulas cardíacas",
      essential:
        "El corazón tiene cuatro cámaras: dos aurículas que reciben sangre y dos ventrículos que la expulsan. Las válvulas auriculoventriculares (tricúspide a la derecha, mitral a la izquierda) impiden el reflujo hacia las aurículas.",
      detail:
        "Las válvulas semilunares (pulmonar y aórtica) se cierran al final de la sístole y generan el segundo ruido. La mitral tiene dos valvas y se ausculta en el ápex, en el 5.º espacio intercostal con la línea medioclavicular.",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
    {
      term: "Pericardio y grandes vasos",
      essential:
        "El pericardio es un saco fibroseroso: la hoja fibrosa lo ancla al diafragma y la serosa forma las hojas parietal y visceral (epicardio), con una cavidad que contiene líquido lubricante. Los grandes vasos son la aorta, el tronco pulmonar, las venas cavas y las venas pulmonares.",
      detail:
        "El pericardio fibroso limita la dilatación aguda del corazón, por eso un derrame rápido produce taponamiento. La aorta ascendente nace del ventrículo izquierdo y el tronco pulmonar del derecho, por delante y a la izquierda de la aorta.",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
    {
      term: "Circulación mayor y menor",
      essential:
        "La circulación menor lleva sangre del ventrículo derecho a los pulmones y la devuelve a la aurícula izquierda; la mayor sale del ventrículo izquierdo hacia el cuerpo y regresa a la aurícula derecha. Son dos circuitos en serie separados por el tabique cardíaco.",
      detail:
        "El circuito pulmonar trabaja a baja presión (unos 25/8 mmHg) porque el pulmón está cerca y la resistencia es baja; el sistémico lo hace a presión mucho mayor. Un cortocircuito entre ambos por una comunicación interventricular sobrecarga el pulmón.",
      source: "Nielsen 16 (p. 268)",
    },
  ],
  histologia: [
    {
      term: "Miocardio",
      essential:
        "Es músculo estriado involuntario formado por fibras ramificadas con uno o dos núcleos centrales, unidas por discos intercalares. Se contrae como un sincitio funcional.",
      detail:
        "Los discos intercalares combinan desmosomas y uniones adherentes (fuerza mecánica) con uniones comunicantes (acoplamiento eléctrico). Esa continuidad iónica explica que un estímulo local se propague a todo el ventrículo.",
      source: "Ross 8e, cap. 11 (p. 353)",
    },
    {
      term: "Arteria elástica y arteria muscular",
      essential:
        "La arteria elástica (aorta y sus ramas mayores) tiene una túnica media con muchas láminas elásticas fenestradas que amortiguan el pulso. La arteria muscular tiene una media de músculo liso y una lámina elástica interna prominente.",
      detail:
        "En la muscular las láminas elásticas se reducen a la interna y a la externa, y la adventicia es relativamente gruesa. La vena que la acompaña muestra pared delgada, luz amplia y válvulas, más frecuentes en los miembros inferiores.",
      source: "Ross 8e, cap. 13 (p. 449)",
    },
    {
      term: "Capilares: continuo, fenestrado y sinusoidal",
      essential:
        "El capilar continuo tiene uniones estrechas y predomina en músculo, piel y sistema nervioso. El fenestrado posee poros y se encuentra en riñón, intestino y glándulas endocrinas; el sinusoidal es discontinuo y aparece en hígado, bazo y médula ósea.",
      detail:
        "Los pericitos rodean la pared capilar y aportan sostén y capacidad de reparación. El endotelio también regula el paso de moléculas y participa en la inflamación y la coagulación.",
      source: "Ross 8e, cap. 13 (p. 449)",
    },
  ],
  fisiologia: [
    {
      term: "Ciclo cardíaco",
      essential:
        "Es la secuencia de sístole y diástole que alterna contracción y relajación de aurículas y ventrículos. El volumen sistólico normal es de unos 70 mL y la fracción de eyección ronda el 60 %.",
      detail:
        "El primer ruido corresponde al cierre de las válvulas auriculoventriculares y el segundo al de las semilunares. La diástole es más larga que la sístole en reposo, lo que da tiempo al llenado ventricular.",
      source: "Guyton 12e, unidad III (cap. 9)",
    },
    {
      term: "Gasto cardíaco y presión arterial",
      essential:
        "El gasto cardíaco es el volumen que expulsa cada ventrículo por minuto y equivale a volumen sistólico por frecuencia cardíaca; en reposo es de unos 5 L/min. La presión arterial resulta del gasto cardíaco por la resistencia periférica total.",
      detail:
        "El gasto se regula por el retorno venoso (mecanismo de Frank-Starling), la contractilidad y el tono simpático. La presión se ajusta en segundos por barorreflejos y en días por el manejo renal de sodio y agua.",
      source: "Guyton 12e, unidad IV",
    },
    {
      term: "Sistema de conducción y ECG",
      essential:
        "El nodo sinoauricular es el marcapasos normal (60–100 lpm); el impulso pasa al nodo auriculoventricular, que lo retrasa, y luego al haz de His y a las fibras de Purkinje. El ECG registra esa actividad eléctrica desde la superficie.",
      detail:
        "La onda P es la despolarización auricular, el complejo QRS la ventricular y la onda T su repolarización. El retraso del nodo AV (unos 0.1 s) permite que las aurículas terminen de llenar los ventrículos antes de que se contraigan.",
      source: "Guyton 12e, unidad III (cap. 10)",
    },
  ],
  clinical: [
    "El dolor por isquemia miocárdica se refiere al tórax retroesternal y al brazo izquierdo porque las fibras viscerales del corazón comparten segmentos medulares C8–T4 con esos dermatomas.",
    "La oclusión de la arteria descendente anterior es la causa más frecuente de infarto anterior; la coronaria izquierda se bifurca en descendente anterior y circunfleja.",
    "En la trombosis venosa profunda el riesgo de embolia pulmonar es mayor cuando el trombo está por encima de la rodilla; la tríada de Virchow (estasis, lesión endotelial e hipercoagulabilidad) explica su origen.",
    "La estenosis mitral produce un soplo diastólico con chasquido de apertura y puede generar congestión pulmonar; la insuficiencia mitral da un soplo sistólico que irradia a la axila.",
  ],
  questions: [
    {
      id: "car-q1",
      subject: "anatomia",
      q: "¿Qué válvula separa la aurícula izquierda del ventrículo izquierdo?",
      options: [
        "Válvula tricúspide",
        "Válvula aórtica",
        "Válvula mitral",
        "Válvula pulmonar",
      ],
      answer: 2,
      explanation:
        "La mitral o bicúspide está entre la aurícula y el ventrículo izquierdos. La tricúspide ocupa el lado derecho y las semilunares (aórtica y pulmonar) se sitúan en las salidas ventriculares.",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
    {
      id: "car-q2",
      subject: "histologia",
      q: "¿Qué rasgo es propio de las fibras miocárdicas y no del músculo esquelético?",
      options: [
        "Núcleos múltiples periféricos",
        "Discos intercalares con uniones comunicantes",
        "Ausencia de estrías transversales",
        "Ausencia de mitocondrias",
      ],
      answer: 1,
      explanation:
        "Los discos intercalares combinan desmosomas, uniones adherentes y uniones comunicantes que acoplan eléctricamente las células. El músculo esquelético tiene núcleos periféricos múltiples y carece de discos intercalares.",
      source: "Ross 8e, cap. 11 (p. 353)",
    },
    {
      id: "car-q3",
      subject: "fisiologia",
      q: "¿Cuál es el marcapasos normal del corazón y su frecuencia intrínseca?",
      options: [
        "Nodo AV, 40–60 lpm",
        "Haz de His, 20–40 lpm",
        "Fibras de Purkinje, 100–120 lpm",
        "Nodo SA, 60–100 lpm",
      ],
      answer: 3,
      explanation:
        "El nodo sinoauricular despolariza de forma espontánea a 60–100 lpm y domina sobre los marcapasos latentes. El nodo AV (40–60 lpm) y las fibras de Purkinje (20–40 lpm) solo asumen el mando si el nodo SA falla.",
      source: "Guyton 12e, cap. 10",
    },
    {
      id: "car-q4",
      subject: "anatomia",
      q: "¿Cuál de estos vasos transporta sangre oxigenada?",
      options: [
        "Arteria pulmonar",
        "Vena pulmonar",
        "Vena cava superior",
        "Tronco pulmonar",
      ],
      answer: 1,
      explanation:
        "Las venas pulmonares llevan sangre oxigenada desde los alvéolos a la aurícula izquierda. Las arterias pulmonares y el tronco pulmonar conducen sangre desoxigenada del ventrículo derecho a los pulmones.",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
    {
      id: "car-q5",
      subject: "histologia",
      q: "Los sinusoides hepáticos se distinguen de otros capilares porque:",
      options: [
        "Tienen uniones estrechas y lámina basal continua",
        "Carecen por completo de endotelio",
        "Presentan endotelio discontinuo, poros amplios y lámina basal discontinua",
        "Solo están rodeados por pericitos contráctiles",
      ],
      answer: 2,
      explanation:
        "La discontinuidad permite el paso de proteínas plasmáticas y células entre la sangre y los hepatocitos. Los capilares continuos, con uniones estrechas, predominan en músculo, piel y tejido nervioso.",
      source: "Ross 8e, cap. 13 (p. 449)",
    },
    {
      id: "car-q6",
      subject: "fisiologia",
      q: "Con un volumen sistólico de 70 mL y una frecuencia de 70 lpm, el gasto cardíaco es aproximadamente:",
      options: ["0.5 L/min", "1.4 L/min", "4.9 L/min", "7.0 L/min"],
      answer: 2,
      explanation:
        "Gasto cardíaco = volumen sistólico por frecuencia = 70 mL × 70 lpm = 4900 mL/min, es decir, unos 4.9 L/min. Es el valor típico de reposo en un adulto.",
      source: "Guyton 12e, cap. 20",
    },
  ],
  flashcards: [
    {
      id: "car-f1",
      subject: "anatomia",
      front: "¿Qué válvula separa el ventrículo derecho del tronco pulmonar?",
      back: "La válvula pulmonar, una válvula semilunar con tres valvas.",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
    {
      id: "car-f2",
      subject: "anatomia",
      front: "¿Qué tres vasos desembocan en la aurícula derecha?",
      back: "La vena cava superior, la vena cava inferior y el seno coronario.",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
    {
      id: "car-f3",
      subject: "histologia",
      front: "¿Cuáles son las tres túnicas de una arteria?",
      back: "Íntima (endotelio y subendotelio), media (músculo liso y elastina) y adventicia (tejido conjuntivo).",
      source: "Ross 8e, cap. 13 (p. 449)",
    },
    {
      id: "car-f4",
      subject: "histologia",
      front: "¿Qué tipo de capilar predomina en el glomérulo renal?",
      back: "El capilar fenestrado, cuyos poros permiten una filtración rápida de líquido.",
      source: "Ross 8e, cap. 13 (p. 449)",
    },
    {
      id: "car-f5",
      subject: "fisiologia",
      front: "¿Qué representa la onda P del electrocardiograma?",
      back: "La despolarización auricular, que precede a la contracción de las aurículas.",
      source: "Guyton 12e, cap. 11",
    },
    {
      id: "car-f6",
      subject: "fisiologia",
      front: "¿Cómo se calcula el gasto cardíaco?",
      back: "Gasto cardíaco = volumen sistólico × frecuencia cardíaca.",
      source: "Guyton 12e, cap. 20",
    },
  ],
}, cardiovascularExtra);
