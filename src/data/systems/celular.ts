import type { SystemModule } from "../../types";
import { withExtra } from "./merge.ts";
import { celularExtra } from "./celular.extra.ts";

export const celular: SystemModule = withExtra({
  id: "celular",
  name: "Célula y tejidos básicos",
  short: "Fundamentos",
  emoji: "🔬",
  tagline:
    "Todo tejido empieza en una célula: aprende a verla y el resto del cuerpo se ordena.",
  anatomia: [
    {
      term: "Niveles de organización estructural",
      essential:
        "El cuerpo se organiza en niveles: químico, celular, tisular, orgánico, sistémico y organismo. Cada nivel surge de la asociación del anterior.",
      detail:
        "La histología estudia el nivel tisular y la anatomía macroscópica, órganos y sistemas. Identificar el nivel evita mezclar escalas al describir una estructura.",
      source: "Moore 9e, cap. 1 (p. 88)",
    },
    {
      term: "Los cuatro tejidos básicos",
      essential:
        "Todo órgano combina cuatro tejidos: epitelial, conjuntivo, muscular y nervioso. La proporción y la disposición de cada uno definen su función.",
      detail:
        "El epitelio cubre y secreta; el conjuntivo sostiene y conecta; el muscular genera fuerza, y el nervioso conduce señales. Aprender sus rasgos permite reconocerlos en cualquier corte.",
      source: "Ross 8e, cap. 4 (p. 123)",
    },
    {
      term: "Organización estructural de la célula",
      essential:
        "La célula se organiza en membrana plasmática, citosol, organelos membranosos y no membranosos, y núcleo. Cada compartimento aloja reacciones que no podrían convivir en el mismo espacio.",
      detail:
        "Los organelos membranosos son retículo endoplásmico, aparato de Golgi, mitocondrias, lisosomas, peroxisomas y vesículas. Los no membranosos incluyen ribosomas, citoesqueleto, centriolos y proteasomas.",
      source: "Ross 8e, cap. 2 (p. 45)",
      why: "La compartimentalización explica por qué una célula puede sintetizar, degradar y producir energía al mismo tiempo sin que las reacciones se estorben.",
      how: "El retículo rugoso sintetiza proteínas que el Golgi modifica y empaqueta; los lisosomas degradan con enzimas ácidas; las mitocondrias producen ATP, y el citoesqueleto da forma, movimiento y transporte interno.",
      trap: "El ribosoma no es un organelo membranoso y el aparato de Golgi no sintetiza proteínas: las modifica y clasifica.",
    },
  ],
  histologia: [
    {
      term: "Tinción de hematoxilina y eosina",
      essential:
        "La hematoxilina tiñe de azul-morado los ácidos nucleicos y otras estructuras basófilas; la eosina tiñe de rosa las proteínas del citoplasma y el colágeno.",
      detail:
        "Es la tinción de rutina por su bajo costo y buen contraste. Los núcleos se ven morados y el citoplasma rosado.",
      source: "Ross 8e, cap. 1 (p. 18)",
    },
    {
      term: "Técnicas especiales: PAS e inmunohistoquímica",
      essential:
        "El PAS tiñe de magenta carbohidratos, glucógeno, mucinas y membranas basales. La inmunohistoquímica usa anticuerpos para localizar antígenos específicos.",
      detail:
        "La inmunohistoquímica con citoqueratinas identifica tumores de origen epitelial. El PAS demuestra glucógeno y membranas basales donde el H&E no basta.",
      source: "Ross 8e, cap. 1 (p. 18)",
    },
    {
      term: "Clasificación de los epitelios",
      essential:
        "Se clasifican por el número de capas (simple o estratificado) y por la forma de la célula superficial (plano, cúbico o cilíndrico).",
      detail:
        "El simple plano reviste alvéolos y endotelio; el estratificado plano protege piel y esófago. Las microvellosidades aumentan la absorción y los cilios movilizan moco.",
      source: "Ross 8e, cap. 5 (p. 133)",
    },
    {
      term: "Tejido conjuntivo",
      essential:
        "Sostiene, une y nutre a los demás tejidos. Su rasgo distintivo es la abundante matriz extracelular, formada por fibras y sustancia fundamental.",
      detail:
        "El colágeno da resistencia, la elastina distensión y las fibras reticulares sostén fino. Se clasifica en laxo, denso, reticular y especializado (cartílago, hueso y sangre).",
      source: "Ross 8e, cap. 6 (p. 187)",
    },
  ],
  fisiologia: [
    {
      term: "Mitocondria y fosforilación oxidativa",
      essential:
        "La mitocondria produce la mayor parte del ATP mediante la cadena respiratoria y la fosforilación oxidativa en su membrana interna.",
      detail:
        "Las crestas aumentan la superficie donde se ubican los complejos respiratorios y la ATP sintasa. Músculo, corazón e hígado tienen muchas mitocondrias por su alta demanda energética.",
      source: "Guyton 12e, unidad I",
    },
    {
      term: "Retículo endoplásmico rugoso y liso",
      essential:
        "El rugoso, con ribosomas adheridos, sintetiza proteínas de secreción y de membrana. El liso sintetiza lípidos y esteroides y detoxifica.",
      detail:
        "En el músculo, el retículo liso se especializa en almacenar y liberar calcio. El aparato de Golgi completa y empaqueta las proteínas.",
      source: "Ross 8e, cap. 2 (p. 45)",
    },
    {
      term: "Bomba de sodio y potasio",
      essential:
        "La ATPasa Na+/K+ expulsa 3 Na+ e introduce 2 K+ por cada ATP hidrolizado, manteniendo el potencial de membrana en reposo.",
      detail:
        "Es transporte activo primario, contra el gradiente. Consume una parte importante del ATP basal y es la diana de los digitálicos.",
      source: "Guyton 12e, cap. 4",
    },
  ],
  clinical: [
    "La necrosis coagulativa conserva el contorno celular y es típica del infarto de miocardio; la caseosa caracteriza a la tuberculosis.",
    "El edema es acumulación de líquido en el intersticio: repasa las fuerzas de Starling antes de memorizar sus causas.",
    "En la metaplasia, un epitelio maduro se transforma en otro más resistente, como el respiratorio que pasa a escamoso en fumadores.",
    "La inmunohistoquímica permite identificar el tejido de origen de un tumor metastásico y orientar el tratamiento.",
  ],
  questions: [
    {
      id: "cel-q1",
      subject: "histologia",
      q: "En una tinción de H&E, ¿qué estructuras tiñe de azul-morado la hematoxilina?",
      options: [
        "Las membranas basales",
        "Los ácidos nucleicos del núcleo",
        "El colágeno del conjuntivo",
        "Los gránulos de glucógeno",
      ],
      answer: 1,
      explanation:
        "La hematoxilina es básica y se une a los ácidos nucleicos y otras estructuras ácidas, llamadas basófilas. El colágeno y el glucógeno se ven con eosina o con PAS.",
      source: "Ross 8e, cap. 1 (p. 18)",
    },
    {
      id: "cel-q2",
      subject: "histologia",
      q: "¿Qué técnica demuestra mejor el glucógeno y las membranas basales?",
      options: ["PAS", "H&E", "Tricrómico de Masson", "Impregnación argéntica"],
      answer: 0,
      explanation:
        "El PAS oxida los carbohidratos y los tiñe de magenta, por lo que resalta glucógeno, mucinas y membranas basales. El tricrómico distingue colágeno de músculo y la impregnación argéntica marca fibras reticulares.",
      source: "Ross 8e, cap. 1 (p. 18)",
    },
    {
      id: "cel-q3",
      subject: "histologia",
      q: "¿Qué epitelio reviste los alvéolos pulmonares para permitir el intercambio gaseoso?",
      options: [
        "Simple cilíndrico",
        "Estratificado plano",
        "Simple plano",
        "Cúbico estratificado",
      ],
      answer: 2,
      explanation:
        "El epitelio simple plano es delgado y permite la difusión rápida de gases. El estratificado plano protege de la fricción y el cilíndrico absorbe o secreta.",
      source: "Ross 8e, cap. 5 (p. 133)",
    },
    {
      id: "cel-q4",
      subject: "anatomia",
      q: "¿Cuál es el nivel de organización que sigue inmediatamente al nivel tisular?",
      options: ["Celular", "Orgánico", "Sistémico", "Químico"],
      answer: 1,
      explanation:
        "Los tejidos se combinan para formar órganos; después los órganos forman sistemas y el organismo. El nivel celular es anterior al tisular.",
      source: "Moore 9e, cap. 1 (p. 88)",
    },
    {
      id: "cel-q5",
      subject: "fisiologia",
      q: "¿Dónde ocurre la fosforilación oxidativa?",
      options: [
        "En la matriz mitocondrial",
        "En el retículo endoplásmico liso",
        "En el citosol",
        "En la membrana mitocondrial interna",
      ],
      answer: 3,
      explanation:
        "Los complejos de la cadena respiratoria y la ATP sintasa están en la membrana interna, plegada en crestas. La matriz alberga el ciclo de Krebs, no la fosforilación oxidativa.",
      source: "Guyton 12e, unidad I",
    },
    {
      id: "cel-q6",
      subject: "fisiologia",
      q: "La bomba Na+/K+ ATPasa, por cada ATP hidrolizado...",
      options: [
        "Introduce 3 Na+ y expulsa 2 K+",
        "Expulsa 2 Na+ e introduce 3 K+",
        "Expulsa 3 Na+ e introduce 2 K+",
        "Expulsa 3 Na+ e introduce 3 K+",
      ],
      answer: 2,
      explanation:
        "El ciclo expulsa 3 Na+ al exterior e introduce 2 K+, lo que genera una corriente neta positiva hacia fuera. Las otras combinaciones invierten los iones o igualan las cargas.",
      source: "Guyton 12e, cap. 4",
    },
  ],
  flashcards: [
    {
      id: "cel-f1",
      subject: "histologia",
      front: "¿Qué tiñe la hematoxilina y qué tiñe la eosina?",
      back: "Hematoxilina: núcleos y estructuras basófilas en azul-morado. Eosina: citoplasma y colágeno en rosa.",
      source: "Ross 8e, cap. 1 (p. 18)",
    },
    {
      id: "cel-f2",
      subject: "anatomia",
      front: "Los cuatro tejidos básicos del cuerpo",
      back: "Epitelial, conjuntivo, muscular y nervioso.",
      source: "Ross 8e, cap. 4 (p. 123)",
    },
    {
      id: "cel-f3",
      subject: "histologia",
      front: "¿Qué estructuras demuestra el PAS?",
      back: "Glucógeno, mucinas y membranas basales, que se tiñen de magenta.",
      source: "Ross 8e, cap. 1 (p. 18)",
    },
    {
      id: "cel-f4",
      subject: "fisiologia",
      front: "Función principal de la mitocondria",
      back: "Producir ATP por fosforilación oxidativa en la membrana interna.",
      source: "Guyton 12e, unidad I",
    },
    {
      id: "cel-f5",
      subject: "fisiologia",
      front: "Diferencia entre retículo endoplásmico rugoso y liso",
      back: "El rugoso sintetiza proteínas de secreción y membrana; el liso sintetiza lípidos y esteroides y detoxifica.",
      source: "Ross 8e, cap. 2 (p. 45)",
    },
    {
      id: "cel-f6",
      subject: "histologia",
      front: "¿Qué tejido conjuntivo especializado tiene matriz líquida?",
      back: "La sangre, cuya matriz es el plasma y cuyas células son los elementos formes.",
      source: "Ross 8e, cap. 10 (p. 307)",
    },
  ],
}, celularExtra);
