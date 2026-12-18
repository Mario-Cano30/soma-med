import type { SystemModule } from "../../types";
import { withExtra } from "./merge.ts";
import { reproductorExtra } from "./reproductor.extra.ts";

export const reproductor: SystemModule = withExtra({
  id: "reproductor",
  name: "Sistema reproductor",
  short: "Reproducción",
  emoji: "🧬",
  tagline: "Cómo se forman las células sexuales y cómo empieza una vida.",
  anatomia: [
    {
      term: "Testículo, epidídimo y cordón espermático",
      essential:
        "Los testículos están en el escroto, producen espermatozoides y testosterona, y drenan por el epidídimo y el conducto deferente.",
      detail:
        "El cordón espermático contiene el conducto deferente, la arteria testicular, el plexo pampiniforme y los nervios; la túnica vaginal es un resto del proceso vaginal del peritoneo.",
      source: "Moore 9e, cap. 6 (p. 929)",
    },
    {
      term: "Ovario y trompa uterina",
      essential:
        "Los ovarios son intraperitoneales y producen ovocitos y hormonas; la trompa uterina recoge el ovocito con sus fimbrias.",
      detail:
        "La trompa tiene infundíbulo, ampolla, istmo y porción intramural; la fecundación suele ocurrir en la ampolla.",
      source: "Moore 9e, cap. 6 (p. 929)",
    },
    {
      term: "Útero y vagina",
      essential:
        "El útero tiene fondo, cuerpo y cuello, y se sostiene por ligamentos como el ancho, el redondo y el cardinal.",
      detail:
        "El saco rectouterino o de Douglas es el punto más bajo del peritoneo pélvico; la vagina es un conducto fibromuscular con epitelio estratificado no queratinizado.",
      source: "Moore 9e, cap. 6 (p. 929)",
    },
  ],
  histologia: [
    {
      term: "Testículo: túbulos y células",
      essential:
        "La espermatogénesis ocurre en los túbulos seminíferos, con células de Sertoli de sostén y células de Leydig en el intersticio.",
      detail:
        "Las células de Sertoli forman la barrera hematotesticular, producen proteína transportadora de andrógenos e inhibina; las de Leydig secretan testosterona bajo estímulo de LH.",
      source: "Ross 8e, cap. 22 (p. 849)",
    },
    {
      term: "Ovario: folículos y cuerpo lúteo",
      essential:
        "El folículo pasa de primordial a primario, secundario y de Graaf; tras la ovulación el remanente forma el cuerpo lúteo.",
      detail:
        "El cuerpo lúteo secreta progesterona y estrógenos; si no hay embarazo degenera en cuerpo lúteo blanco, y si lo hay la hCG lo mantiene.",
      source: "Ross 8e, cap. 23 (p. 893)",
    },
    {
      term: "Endometrio: fases proliferativa y secretora",
      essential:
        "El endometrio tiene una capa basal permanente y una funcional que crece con estrógenos y se transforma con progesterona.",
      detail:
        "En la fase proliferativa predominan glándulas rectas y mitosis; en la secretora, glándulas tortuosas con glucógeno y edema del estroma. La menstruación descama la capa funcional.",
      source: "Ross 8e, cap. 23 (p. 893)",
    },
  ],
  fisiologia: [
    {
      term: "Eje reproductor y hormonas sexuales",
      essential:
        "La GnRH hipotalámica estimula FSH y LH hipofisarias, que actúan sobre las gónadas; testosterona, estrógenos y progesterona frenan el eje por retroalimentación.",
      detail:
        "En el varón la LH estimula a las células de Leydig y la FSH, junto con la testosterona, sostiene la espermatogénesis; la inhibina de Sertoli frena la FSH.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      term: "Ciclo menstrual",
      essential:
        "El ciclo dura en promedio 28 días: fase folicular con estrógenos, ovulación por pico de LH y fase lútea con progesterona.",
      detail:
        "El pico de LH ocurre hacia la mitad del ciclo y desencadena la ovulación unas 24–36 horas después; si no hay fecundación, el cuerpo lúteo involuciona y aparece la menstruación.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      term: "Fecundación, implantación y placenta",
      essential:
        "La fecundación ocurre en la ampolla de la trompa y el blastocisto se implanta en el endometrio unos seis a siete días después.",
      detail:
        "El trofoblasto secreta hCG, que mantiene el cuerpo lúteo; la placenta deriva de trofoblasto y decidua y permite el intercambio sin mezclar las sangres materna y fetal.",
      source: "Guyton 12e, unidad XIV",
    },
  ],
  clinical: [
    "Embarazo ectópico: la implantación fuera del útero ocurre sobre todo en la ampolla tubárica y se presenta con amenorrea, dolor pélvico y β-hCG positiva; es una urgencia por riesgo de ruptura.",
    "Cáncer cervicouterino: el virus del papiloma humano 16 y 18 es el factor causal principal; el tamizaje con citología y prueba de VPH permite detectar lesiones precursoras.",
    "Hiperplasia prostática benigna: el crecimiento de la zona transicional obstruye la uretra prostática y causa síntomas urinarios bajos; el PSA puede elevarse también en el cáncer.",
    "Anticonceptivos orales combinados: el estrógeno y el progestágeno frenan la GnRH y el pico de LH, con lo que inhiben la ovulación.",
  ],
  questions: [
    {
      id: "rep-q1",
      subject: "anatomia",
      q: "¿Cuál es el sitio más frecuente de embarazo ectópico?",
      options: [
        "Istmo de la trompa uterina",
        "Ampolla de la trompa uterina",
        "Cuello uterino",
        "Fondo del útero",
      ],
      answer: 1,
      explanation:
        "La ampolla es el segmento más ancho y el sitio habitual de la fecundación, por eso también el más frecuente de implantación ectópica. En el cuello se habla de embarazo cervical, mucho más raro.",
      source: "Moore 9e, cap. 6 (p. 929)",
    },
    {
      id: "rep-q2",
      subject: "anatomia",
      q: "¿Qué conducto continúa al epidídimo y conduce los espermatozoides hacia la pelvis?",
      options: [
        "El conducto deferente",
        "La uretra esponjosa",
        "El conducto eyaculador",
        "El túbulo seminífero",
      ],
      answer: 0,
      explanation:
        "El conducto deferente sale de la cola del epidídimo y asciende en el cordón espermático; se une a la vesícula seminal para formar el conducto eyaculador. La uretra esponjosa está en el pene.",
      source: "Moore 9e, cap. 6 (p. 929)",
    },
    {
      id: "rep-q3",
      subject: "histologia",
      q: "¿Qué célula forma la barrera hematotesticular?",
      options: [
        "Célula de Leydig",
        "Espermatocito primario",
        "Célula de Sertoli",
        "Célula mioide",
      ],
      answer: 2,
      explanation:
        "Las uniones estrechas entre células de Sertoli aíslan los compartimentos basal y adluminal del túbulo. Las de Leydig están en el intersticio y producen testosterona.",
      source: "Ross 8e, cap. 22 (p. 849)",
    },
    {
      id: "rep-q4",
      subject: "histologia",
      q: "¿Qué produce el cuerpo lúteo?",
      options: [
        "Progesterona y estrógenos",
        "Solo FSH",
        "Solo hCG",
        "Testosterona",
      ],
      answer: 0,
      explanation:
        "El cuerpo lúteo secreta progesterona y estrógenos para preparar y mantener el endometrio. La hCG la produce el trofoblasto del embrión.",
      source: "Ross 8e, cap. 23 (p. 893)",
    },
    {
      id: "rep-q5",
      subject: "fisiologia",
      q: "¿Qué evento desencadena la ovulación?",
      options: [
        "El aumento de FSH al inicio del ciclo",
        "El pico de LH a mitad del ciclo",
        "La caída de progesterona al final del ciclo",
        "La secreción de hCG por el trofoblasto",
      ],
      answer: 1,
      explanation:
        "El pico de LH, precedido por el de estrógenos, rompe el folículo y libera el ovocito unas 24–36 horas después. La hCG solo aparece si hay embarazo.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      id: "rep-q6",
      subject: "clinica",
      q: "¿Cómo inhiben la ovulación los anticonceptivos orales combinados?",
      options: [
        "Bloqueando directamente los receptores ováricos de progesterona",
        "Destruyendo los folículos primordiales",
        "Aumentando la secreción de GnRH",
        "Frenando la GnRH y el pico de LH por retroalimentación negativa",
      ],
      answer: 3,
      explanation:
        "El estrógeno y el progestágeno exógenos mantienen el feedback negativo sobre hipotálamo e hipófisis; sin pico de LH no hay ovulación. No destruyen folículos ni actúan solo en el ovario.",
      source: "Guyton 12e, unidad XIV",
    },
  ],
  flashcards: [
    {
      id: "rep-f1",
      subject: "anatomia",
      front:
        "¿Cuáles son las porciones de la trompa uterina, de lateral a medial?",
      back: "Infundíbulo con fimbrias, ampolla, istmo y porción intramural.",
      source: "Moore 9e, cap. 6 (p. 929)",
    },
    {
      id: "rep-f2",
      subject: "anatomia",
      front: "¿Qué contiene el cordón espermático?",
      back: "Conducto deferente, arteria testicular, plexo pampiniforme, nervios y linfáticos.",
      source: "Moore 9e, cap. 6 (p. 929)",
    },
    {
      id: "rep-f3",
      subject: "histologia",
      front: "¿Qué funciones cumplen las células de Sertoli?",
      back: "Sostienen la espermatogénesis, forman la barrera hematotesticular, secretan proteína transportadora de andrógenos e inhibina.",
      source: "Ross 8e, cap. 22 (p. 849)",
    },
    {
      id: "rep-f4",
      subject: "histologia",
      front: "Diferencia entre endometrio proliferativo y secretor",
      back: "El proliferativo crece por estrógenos con glándulas rectas; el secretor tiene glándulas tortuosas con glucógeno por progesterona.",
      source: "Ross 8e, cap. 23 (p. 893)",
    },
    {
      id: "rep-f5",
      subject: "fisiologia",
      front: "¿Qué hormona mantiene el cuerpo lúteo si hay embarazo?",
      back: "La hCG del trofoblasto, hasta que la placenta asume la producción de progesterona.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      id: "rep-f6",
      subject: "clinica",
      front: "¿Qué virus se asocia al cáncer cervicouterino?",
      back: "El virus del papiloma humano, sobre todo los tipos 16 y 18.",
      source: "Guyton 12e, unidad XIV",
    },
  ],
}, reproductorExtra);
