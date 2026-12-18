import type { SystemModule } from "../../types";
import { withExtra } from "./merge.ts";
import { respiratorioExtra } from "./respiratorio.extra.ts";

export const respiratorio: SystemModule = withExtra({
  id: "respiratorio",
  name: "Sistema respiratorio",
  short: "Pulmones y vías aéreas",
  emoji: "🫁",
  tagline:
    "Del aire a la sangre: cómo el pulmón oxigena cada célula del cuerpo.",
  anatomia: [
    {
      term: "Vías aéreas superiores",
      essential:
        "Comprenden la nariz, la cavidad nasal, los senos paranasales y la faringe. Su función es calentar, humidificar y filtrar el aire antes de que llegue a la tráquea.",
      detail:
        "La mucosa nasal y los cornetes aumentan la superficie de contacto y generan turbulencias que retienen partículas. El aire alcanza la tráquea a unos 37 °C y con humedad cercana al 100 %.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      term: "Laringe y tráquea",
      essential:
        "La laringe está formada por cartílagos (tiroides, cricoides y aritenoides) y contiene los pliegues vocales. La tráquea es un tubo con 15 a 20 anillos cartilaginosos en forma de C que se abre en la carina.",
      detail:
        "El cartílago cricoides es el único anillo completo y el punto de referencia para la cricotiroidotomía. La carina se sitúa a nivel del ángulo esternal (T4–T5) y marca la bifurcación en los bronquios principales.",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
    {
      term: "Bronquios y pulmones",
      essential:
        "El bronquio principal derecho es más ancho, corto y vertical que el izquierdo. El pulmón derecho tiene tres lóbulos y el izquierdo dos, con la língula y la escotadura cardíaca.",
      detail:
        "Cada lóbulo se divide en segmentos broncopulmonares (unos diez por pulmón), cada uno con su propio bronquio y arteria. Esa organización permite resecar un segmento sin afectar a los vecinos.",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
  ],
  histologia: [
    {
      term: "Epitelio respiratorio",
      essential:
        "Desde la cavidad nasal hasta los bronquiolos, la vía aérea está revestida por epitelio pseudoestratificado cilíndrico ciliado con células caliciformes. El moco atrapa partículas y los cilios las desplazan hacia la faringe.",
      detail:
        "Este mecanismo se llama escalera mucociliar y se deteriora con el humo del tabaco, lo que favorece infecciones. En los bronquiolos el epitelio se vuelve cúbico simple y aparecen células de Clara.",
      source: "Ross 8e, cap. 19 (p. 719)",
    },
    {
      term: "Alvéolos: neumocitos tipo I y II",
      essential:
        "Los neumocitos tipo I cubren cerca del 95 % de la superficie alveolar y forman la pared delgada del intercambio. Los neumocitos tipo II secretan surfactante y actúan como células madre del epitelio alveolar.",
      detail:
        "El surfactante es una mezcla rica en dipalmitoilfosfatidilcolina que reduce la tensión superficial y evita el colapso al final de la espiración. Los macrófagos alveolares se encargan de la limpieza de partículas y microorganismos.",
      source: "Ross 8e, cap. 19 (p. 719)",
    },
    {
      term: "Pleura y barrera alvéolo-capilar",
      essential:
        "La pleura visceral cubre el pulmón y la parietal tapiza la pared torácica; entre ambas queda un espacio virtual con líquido seroso que permite el deslizamiento. La barrera alvéolo-capilar está formada por el surfactante, el neumocito tipo I, una lámina basal fusionada y el endotelio capilar.",
      detail:
        "Su grosor es de apenas 0.2 a 0.6 µm, lo que hace muy eficiente la difusión de gases. La presión negativa de la cavidad pleural mantiene el pulmón expandido contra la pared torácica.",
      source: "Ross 8e, cap. 19 (p. 719)",
    },
  ],
  fisiologia: [
    {
      term: "Mecánica ventilatoria y volúmenes pulmonares",
      essential:
        "La inspiración es activa: el diafragma desciende y los intercostales externos elevan las costillas. La espiración en reposo es pasiva por retroceso elástico del pulmón.",
      detail:
        "El volumen corriente es de unos 500 mL y la capacidad pulmonar total de 6 L en el adulto. La presión intrapleural es negativa y se vuelve más negativa durante la inspiración.",
      source: "Guyton 12e, unidad VII (cap. 37)",
    },
    {
      term: "Intercambio gaseoso y relación ventilación-perfusión",
      essential:
        "El oxígeno difunde del alvéolo a la sangre y el CO2 en sentido contrario, impulsados por diferencias de presión parcial. La PO2 alveolar ronda 100 mmHg y la PCO2 40 mmHg.",
      detail:
        "La relación ventilación-perfusión normal es cercana a 0.8; los vértices pulmonares ventilan más de lo que perfunden y las bases al revés. El desequilibrio entre ventilación y perfusión es la causa más frecuente de hipoxemia.",
      source: "Guyton 12e, unidad VII (cap. 39)",
    },
    {
      term: "Transporte de O2 y CO2 y control de la respiración",
      essential:
        "Casi todo el oxígeno viaja unido a la hemoglobina, que puede fijar cuatro moléculas y se satura alrededor del 98 %. El CO2 se transporta sobre todo como bicarbonato.",
      detail:
        "La curva de disociación de la hemoglobina es sigmoidea y se desplaza a la derecha con el aumento de CO2, H+ y temperatura. El centro respiratorio bulbar responde al CO2 y a los H+ del líquido cefalorraquídeo, y los quimiorreceptores periféricos sobre todo a la hipoxia.",
      source: "Guyton 12e, unidad VII (cap. 40)",
    },
  ],
  clinical: [
    "La neumonía por aspiración afecta con más frecuencia al lóbulo inferior derecho porque el bronquio principal derecho es más ancho y vertical.",
    "El déficit de surfactante en el prematuro causa enfermedad de membrana hialina: los alvéolos colapsan y el recién nacido presenta dificultad respiratoria progresiva.",
    "El neumotórax a tensión desplaza el mediastino y compromete el retorno venoso; se descomprime de inmediato, antes de confirmarlo con radiografía.",
    "En la enfermedad pulmonar obstructiva crónica el atrapamiento de aire aumenta el diámetro anteroposterior del tórax y produce el tórax en tonel.",
  ],
  questions: [
    {
      id: "res-q1",
      subject: "anatomia",
      q: "¿Qué bronquio tiene mayor riesgo de aspiración de cuerpos extraños y por qué?",
      options: [
        "El izquierdo, por ser más corto",
        "El derecho, por ser más ancho y vertical",
        "El izquierdo, por su ángulo agudo",
        "El derecho, por ser más estrecho",
      ],
      answer: 1,
      explanation:
        "El bronquio principal derecho es más ancho, corto y vertical, por lo que sigue la trayectoria de la tráquea. Por eso los cuerpos extraños y las secreciones caen con más frecuencia en el pulmón derecho.",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
    {
      id: "res-q2",
      subject: "histologia",
      q: "¿Qué células producen el surfactante pulmonar?",
      options: [
        "Neumocitos tipo I",
        "Macrófagos alveolares",
        "Células caliciformes",
        "Neumocitos tipo II",
      ],
      answer: 3,
      explanation:
        "Los neumocitos tipo II secretan surfactante y además son la reserva proliferativa del epitelio alveolar. Los neumocitos tipo I forman la superficie de intercambio y no sintetizan surfactante.",
      source: "Ross 8e, cap. 19 (p. 719)",
    },
    {
      id: "res-q3",
      subject: "fisiologia",
      q: "La mayor parte del CO2 de la sangre viaja como:",
      options: [
        "Gas disuelto en el plasma",
        "Unido a la hemoglobina",
        "Bicarbonato",
        "Ácido carbónico libre",
      ],
      answer: 2,
      explanation:
        "Cerca del 70 % del CO2 se convierte en bicarbonato por acción de la anhidrasa carbónica eritrocitaria. Solo una fracción pequeña viaja disuelta o unida a la hemoglobina como carbaminohemoglobina.",
      source: "Guyton 12e, cap. 40",
    },
    {
      id: "res-q4",
      subject: "anatomia",
      q: "¿Cuál es la característica del pulmón izquierdo?",
      options: [
        "Tres lóbulos y una fisura oblicua",
        "Dos lóbulos y una escotadura cardíaca",
        "Un solo lóbulo sin fisuras",
        "Dos lóbulos y tres fisuras",
      ],
      answer: 1,
      explanation:
        "El pulmón izquierdo tiene lóbulos superior e inferior separados por una fisura oblicua, y su borde anterior muestra la escotadura cardíaca con la língula. El derecho tiene tres lóbulos y dos fisuras.",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
    {
      id: "res-q5",
      subject: "histologia",
      q: "El epitelio que reviste la tráquea y los bronquios principales es:",
      options: [
        "Escamoso simple",
        "Cúbico simple con microvellosidades",
        "Pseudoestratificado cilíndrico ciliado con células caliciformes",
        "Estratificado escamoso queratinizado",
      ],
      answer: 2,
      explanation:
        "Ese epitelio forma la escalera mucociliar: las caliciformes producen moco y los cilios lo desplazan hacia la faringe. El escamoso simple solo aparece en el alvéolo y el estratificado queratinizado pertenece a la piel.",
      source: "Ross 8e, cap. 19 (p. 719)",
    },
    {
      id: "res-q6",
      subject: "fisiologia",
      q: "¿Cuál es el principal estímulo del centro respiratorio en condiciones normales?",
      options: [
        "La hipoxia arterial",
        "El aumento de PCO2 y de H+ arterial",
        "La distensión pulmonar",
        "El descenso de la temperatura sanguínea",
      ],
      answer: 1,
      explanation:
        "El CO2 atraviesa la barrera hematoencefálica y genera H+ en el líquido cefalorraquídeo, que estimula los quimiorreceptores centrales. La hipoxia actúa sobre los cuerpos carotídeos y solo se vuelve un estímulo potente cuando es grave.",
      source: "Guyton 12e, cap. 41",
    },
  ],
  flashcards: [
    {
      id: "res-f1",
      subject: "anatomia",
      front: "¿Qué es la carina y a qué nivel se ubica?",
      back: "La bifurcación de la tráquea en los bronquios principales, a nivel del ángulo esternal (T4–T5).",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
    {
      id: "res-f2",
      subject: "anatomia",
      front: "¿Cuántos lóbulos tiene el pulmón derecho y cómo se separan?",
      back: "Tres: superior, medio e inferior, separados por las fisuras oblicua y horizontal.",
      source: "Moore 9e, cap. 4 (p. 536)",
    },
    {
      id: "res-f3",
      subject: "histologia",
      front: "¿Qué función cumple el surfactante?",
      back: "Reduce la tensión superficial alveolar y evita el colapso pulmonar al final de la espiración.",
      source: "Ross 8e, cap. 19 (p. 719)",
    },
    {
      id: "res-f4",
      subject: "histologia",
      front: "¿Qué componentes forman la barrera alvéolo-capilar?",
      back: "Surfactante y líquido alveolar, neumocito tipo I, lámina basal fusionada y endotelio capilar.",
      source: "Ross 8e, cap. 19 (p. 719)",
    },
    {
      id: "res-f5",
      subject: "fisiologia",
      front: "¿Qué es la capacidad vital?",
      back: "El máximo volumen que se puede espirar tras una inspiración máxima; suma el volumen corriente y los volúmenes de reserva inspiratorio y espiratorio.",
      source: "Guyton 12e, cap. 37",
    },
    {
      id: "res-f6",
      subject: "fisiologia",
      front: "¿Cómo se transporta la mayor parte del oxígeno en la sangre?",
      back: "Unido a la hemoglobina (cerca del 98 %); solo una pequeña fracción viaja disuelta en el plasma.",
      source: "Guyton 12e, cap. 40",
    },
  ],
}, respiratorioExtra);
