import type { SystemModule } from "../../types";
import { withExtra } from "./merge.ts";
import { urinarioExtra } from "./urinario.extra.ts";

export const urinario: SystemModule = withExtra({
  id: "urinario",
  name: "Sistema urinario",
  short: "Riñones y vejiga",
  emoji: "💧",
  tagline:
    "El filtro silencioso: 180 litros al día para producir litro y medio de orina.",
  anatomia: [
    {
      term: "Riñón: situación y estructura",
      essential:
        "Los riñones son retroperitoneales y se extienden de T12 a L3; el derecho está algo más bajo por el hígado. En un corte se distinguen corteza, médula con pirámides, columnas renales y seno renal.",
      detail:
        "Las pirámides drenan en los cálices menores y mayores, que convergen en la pelvis renal y luego en el uréter. La cápsula fibrosa envuelve al riñón y la grasa perirrenal lo protege.",
      source: "Moore 9e, cap. 5 (p. 707)",
    },
    {
      term: "Nefrona: corpúsculo y túbulos",
      essential:
        "La nefrona comienza en el corpúsculo renal (glomérulo más cápsula de Bowman) y sigue con el túbulo contorneado proximal, el asa de Henle, el túbulo contorneado distal y el conducto colector. Cada riñón contiene alrededor de un millón de nefronas.",
      detail:
        "Las nefronas corticales son la mayoría y tienen asas cortas; las yuxtamedulares tienen asas largas que penetran en la médula y son clave para concentrar la orina. El túbulo proximal se reconoce por su ribete en cepillo.",
      source: "Ross 8e, cap. 20 (p. 757)",
    },
    {
      term: "Vías urinarias: uréteres, vejiga y uretra",
      essential:
        "Los uréteres descienden retroperitoneales y presentan tres estrechamientos: la unión ureteropiélica, el cruce de los vasos ilíacos y la unión vesicoureteral. La vejiga tiene un trígono entre los dos orificios ureterales y el orificio uretral interno.",
      detail:
        "La uretra femenina mide unos 4 cm y desemboca en el vestíbulo vaginal; la masculina tiene porciones prostática, membranosa y esponjosa. La uretra femenina corta explica la mayor frecuencia de infecciones urinarias ascendentes.",
      source: "Moore 9e, cap. 6 (p. 929)",
    },
  ],
  histologia: [
    {
      term: "Corpúsculo renal y barrera de filtración",
      essential:
        "El corpúsculo renal tiene un penacho capilar (glomérulo) rodeado por la cápsula de Bowman. La barrera de filtración consta de endotelio fenestrado, membrana basal glomerular y podocitos con sus hendiduras de filtración.",
      detail:
        "Los podocitos emiten pedicelos que se interdigitan y dejan entre ellos las hendiduras cubiertas por un diafragma. Las células mesangiales sostienen el penacho y pueden contraerse para regular el flujo capilar.",
      source: "Ross 8e, cap. 20 (p. 757)",
    },
    {
      term: "Túbulos y aparato yuxtaglomerular",
      essential:
        "El túbulo proximal tiene células cúbicas con ribete en cepillo y muchas mitocondrias; el asa de Henle alterna segmentos delgados y gruesos; el distal tiene células cúbicas simples. El aparato yuxtaglomerular reúne la mácula densa, las células yuxtaglomerulares y las células mesangiales extraglomerulares.",
      detail:
        "La mácula densa detecta la concentración de NaCl en el túbulo distal y las células yuxtaglomerulares de la arteriola aferente secretan renina. Ese conjunto regula la presión arterial y el balance de sodio.",
      source: "Ross 8e, cap. 20 (p. 757)",
    },
    {
      term: "Urotelio",
      essential:
        "Los uréteres, la vejiga y la uretra proximal están revestidos por epitelio de transición o urotelio. Sus células superficiales en paraguas y sus uniones estrechas forman una barrera impermeable a la orina.",
      detail:
        "El urotelio se distiende sin romperse gracias a vesículas fusiformes de membrana que se incorporan a la superficie. Es un epitelio con capacidad de adaptación a cambios bruscos de volumen.",
      source: "Ross 8e, cap. 20 (p. 757)",
    },
  ],
  fisiologia: [
    {
      term: "Filtración glomerular y TFG",
      essential:
        "La filtración depende de la presión neta entre la presión hidrostática del capilar glomerular y las fuerzas que se oponen (presión oncótica y presión en la cápsula). La tasa de filtración glomerular normal es de unos 125 mL/min.",
      detail:
        "Eso equivale a 180 L de filtrado al día, del cual se reabsorbe cerca del 99 %. La TFG se autorregula por el reflejo miogénico y por la retroalimentación tubuloglomerular de la mácula densa.",
      source: "Guyton 12e, unidad V (cap. 26)",
    },
    {
      term: "Reabsorción, secreción y concentración de la orina",
      essential:
        "El túbulo proximal reabsorbe cerca del 65 % del sodio y del agua filtrados. El asa de Henle crea un gradiente osmótico medular y el conducto colector ajusta la concentración final bajo el control de la ADH.",
      detail:
        "La ADH inserta acuaporinas en el conducto colector y permite reabsorber agua; la aldosterona aumenta la reabsorción de sodio y la secreción de potasio. La orina puede concentrarse hasta unos 1200 mOsm/kg.",
      source: "Guyton 12e, unidad V",
    },
    {
      term: "Equilibrio ácido-base y diuréticos",
      essential:
        "El riñón reabsorbe bicarbonato, secreta H+ y genera amonio para eliminar ácidos fijos. Los diuréticos actúan en transportadores específicos de la nefrona y modifican el volumen y los electrolitos.",
      detail:
        "Los diuréticos de asa inhiben el cotransportador Na-K-2Cl de la rama gruesa ascendente y pueden causar hipokalemia; las tiazidas inhiben el cotransportador Na-Cl del túbulo distal. Los ahorradores de potasio bloquean la aldosterona o el canal de sodio del conducto colector.",
      source: "Guyton 12e, unidad V",
    },
  ],
  clinical: [
    "La glomerulonefritis postestreptocócica produce hematuria y proteinuria por inflamación glomerular; la orina color té es característica.",
    "El cólico renal duele en el flanco y puede irradiarse a la ingle; los cálculos se impactan en los tres estrechamientos del uréter.",
    "La infección urinaria es más frecuente en la mujer por la uretra corta; en el varón mayor, la hipertrofia prostática favorece la retención.",
    "La diabetes insípida central cursa con poliuria diluida por falta de ADH, mientras que la nefrogénica se debe a resistencia renal a la hormona.",
  ],
  questions: [
    {
      id: "uri-q1",
      subject: "anatomia",
      q: "¿A qué nivel vertebral se sitúan los riñones?",
      options: ["T4–T8", "T12–L3", "L5–S1", "C7–T1"],
      answer: 1,
      explanation:
        "Los riñones son retroperitoneales y se extienden desde la 12.ª vértebra torácica hasta la 3.ª lumbar. El derecho está algo más bajo porque el hígado lo desplaza.",
      source: "Moore 9e, cap. 5 (p. 707)",
    },
    {
      id: "uri-q2",
      subject: "histologia",
      q: "La barrera de filtración glomerular está formada por:",
      options: [
        "Endotelio fenestrado, membrana basal glomerular y podocitos",
        "Epitelio cúbico simple y membrana basal",
        "Endotelio continuo y pericitos",
        "Células mesangiales y mácula densa",
      ],
      answer: 0,
      explanation:
        "La barrera combina el endotelio fenestrado del capilar, la membrana basal glomerular y las hendiduras entre los pedicelos de los podocitos. Las células mesangiales dan sostén, pero no forman parte de la barrera.",
      source: "Ross 8e, cap. 20 (p. 757)",
    },
    {
      id: "uri-q3",
      subject: "fisiologia",
      q: "Con una TFG de 125 mL/min, ¿cuánto filtrado se produce al día aproximadamente?",
      options: ["18 L", "60 L", "180 L", "500 L"],
      answer: 2,
      explanation:
        "125 mL/min por 1440 minutos da unos 180 L al día. Como se reabsorbe cerca del 99 %, la orina final es de aproximadamente 1.5 L diarios.",
      source: "Guyton 12e, cap. 26",
    },
    {
      id: "uri-q4",
      subject: "anatomia",
      q: "La uretra femenina se caracteriza por:",
      options: [
        "Ser larga y atravesar la próstata",
        "Ser corta (unos 4 cm) y favorecer infecciones ascendentes",
        "Desembocar en el periné posterior",
        "Tener tres porciones como la masculina",
      ],
      answer: 1,
      explanation:
        "La uretra femenina mide alrededor de 4 cm y desemboca en el vestíbulo vaginal, por delante de la vagina. Su longitud corta facilita que las bacterias asciendan hasta la vejiga.",
      source: "Moore 9e, cap. 6 (p. 929)",
    },
    {
      id: "uri-q5",
      subject: "histologia",
      q: "¿Qué epitelio reviste la vejiga urinaria?",
      options: [
        "Escamoso estratificado queratinizado",
        "De transición o urotelio",
        "Cúbico simple",
        "Cilíndrico ciliado",
      ],
      answer: 1,
      explanation:
        "El urotelio tolera la distensión y forma una barrera impermeable gracias a las células en paraguas y sus uniones estrechas. El escamoso queratinizado pertenece a la piel y el cilíndrico ciliado a la vía respiratoria.",
      source: "Ross 8e, cap. 20 (p. 757)",
    },
    {
      id: "uri-q6",
      subject: "fisiologia",
      q: "La ADH aumenta la reabsorción de agua principalmente en:",
      options: [
        "El túbulo contorneado proximal",
        "La rama descendente del asa de Henle",
        "El conducto colector",
        "La cápsula de Bowman",
      ],
      answer: 2,
      explanation:
        "La ADH inserta acuaporinas tipo 2 en la membrana apical del conducto colector y del túbulo distal final. La rama descendente es permeable al agua de forma constitutiva, sin necesidad de ADH.",
      source: "Guyton 12e, cap. 28",
    },
  ],
  flashcards: [
    {
      id: "uri-f1",
      subject: "anatomia",
      front: "¿Qué es el trígono vesical y dónde se ubica?",
      back: "El área triangular del suelo de la vejiga, entre los dos orificios ureterales y el orificio uretral interno.",
      source: "Moore 9e, cap. 6 (p. 929)",
    },
    {
      id: "uri-f2",
      subject: "anatomia",
      front: "¿Cuáles son las tres porciones de la uretra masculina?",
      back: "Prostática, membranosa y esponjosa.",
      source: "Moore 9e, cap. 6 (p. 929)",
    },
    {
      id: "uri-f3",
      subject: "histologia",
      front: "¿Qué células forman la capa visceral de la cápsula de Bowman?",
      back: "Los podocitos, cuyos pedicelos dejan entre sí las hendiduras de filtración.",
      source: "Ross 8e, cap. 20 (p. 757)",
    },
    {
      id: "uri-f4",
      subject: "histologia",
      front: "¿Qué células del aparato yuxtaglomerular secretan renina?",
      back: "Las células yuxtaglomerulares (granulares) de la pared de la arteriola aferente.",
      source: "Ross 8e, cap. 20 (p. 757)",
    },
    {
      id: "uri-f5",
      subject: "fisiologia",
      front: "¿Qué porcentaje del filtrado glomerular se reabsorbe?",
      back: "Aproximadamente el 99 %; por eso 180 L de filtrado producen alrededor de 1.5 L de orina al día.",
      source: "Guyton 12e, cap. 28",
    },
    {
      id: "uri-f6",
      subject: "fisiologia",
      front:
        "¿Qué efecto tiene la aldosterona en el túbulo distal y el conducto colector?",
      back: "Aumenta la reabsorción de sodio y la secreción de potasio e hidrogeniones.",
      source: "Guyton 12e, unidad V",
    },
  ],
}, urinarioExtra);
