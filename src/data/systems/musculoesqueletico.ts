import type { SystemModule } from "../../types";
import { withExtra } from "./merge.ts";
import { musculoesqueleticoExtra } from "./musculoesqueletico.extra.ts";

export const musculoesqueletico: SystemModule = withExtra({
  id: "musculoesqueletico",
  name: "Sistema musculoesquelético",
  short: "Huesos y músculos",
  emoji: "🦴",
  tagline:
    "Del osteón al hombro que se luxa: el aparato locomotor explicado para no olvidarlo.",
  anatomia: [
    {
      term: "Plexo braquial",
      essential:
        "Red formada por los ramos anteriores de C5 a T1 que inerva el miembro superior. Se organiza en raíces, troncos, divisiones, fascículos y nervios terminales.",
      detail:
        "Sus nervios terminales son musculocutáneo, axilar, radial, mediano y cubital. La lesión alta de C5-C6 (Erb) afecta deltoides y bíceps; la de C8-T1 (Klumpke) afecta la mano.",
      source: "Moore 9e, cap. 3 (p. 305)",
    },
    {
      term: "Manguito rotador",
      essential:
        "Cuatro músculos que estabilizan la cabeza humeral en la cavidad glenoidea: supraespinoso, infraespinoso, redondo menor y subescapular.",
      detail:
        "Mnemotecnia SITS. El supraespinoso inicia la abducción; el infraespinoso y el redondo menor rotan externamente, y el subescapular rota internamente.",
      source: "Moore 9e, cap. 3 (p. 305)",
    },
    {
      term: "Túnel carpiano",
      essential:
        "Conducto osteofibroso en la cara palmar de la muñeca, limitado por los huesos del carpo y el retináculo flexor. Da paso al nervio mediano y a los tendones flexores.",
      detail:
        "El nervio mediano es la estructura más superficial y la más vulnerable. Su compresión produce el síndrome del túnel carpiano.",
      source: "Moore 9e, cap. 3 (p. 305)",
    },
  ],
  histologia: [
    {
      term: "Osteón o sistema de Havers",
      essential:
        "Unidad estructural del hueso compacto: laminillas concéntricas de matriz alrededor de un conducto central que contiene vasos y nervios.",
      detail:
        "Los osteocitos ocupan lagunas y se comunican por canalículos. Los conductos de Volkmann conectan los conductos de Havers entre sí y con el periostio.",
      source: "Ross 8e, cap. 8 (p. 249)",
    },
    {
      term: "Osteoblasto, osteocito y osteoclasto",
      essential:
        "El osteoblasto forma matriz ósea y queda atrapado como osteocito; el osteoclasto es un macrófago multinucleado que reabsorbe hueso.",
      detail:
        "El osteoblasto deriva del mesénquima; el osteoclasto, de la fusión de monocitos. El equilibrio entre ambos mantiene la masa ósea.",
      source: "Ross 8e, cap. 8 (p. 249)",
    },
    {
      term: "Cartílago hialino",
      essential:
        "Cartílago más abundante: condrocitos en lagunas dentro de una matriz firme, avascular y sin nervios. Forma el molde fetal y las superficies articulares.",
      detail:
        "Se nutre por difusión desde el líquido sinovial o el pericondrio. Su matriz contiene colágeno tipo II y proteoglucanos que retienen agua.",
      source: "Ross 8e, cap. 7 (p. 227)",
    },
  ],
  fisiologia: [
    {
      term: "Sarcómero",
      essential:
        "Unidad contráctil del músculo estriado, delimitada por dos líneas Z. Contiene filamentos delgados de actina y gruesos de miosina.",
      detail:
        "En la contracción, la banda I y la zona H se acortan, mientras la banda A conserva la longitud de la miosina: teoría del deslizamiento.",
      source: "Guyton 12e, cap. 6",
    },
    {
      term: "Acoplamiento excitación-contracción",
      essential:
        "El potencial de acción viaja por los túbulos T y libera Ca2+ del retículo sarcoplásmico; el calcio se une a la troponina C y permite la interacción actina-miosina.",
      detail:
        "La unión del calcio desplaza la tropomiosina y deja libres los sitios de unión de la miosina. La relajación ocurre cuando el calcio se recaptura con gasto de ATP.",
      source: "Guyton 12e, cap. 7",
    },
    {
      term: "Remodelación ósea",
      essential:
        "El hueso se renueva por unidades de remodelación: los osteoclastos reabsorben y los osteoblastos depositan matriz nueva.",
      detail:
        "La PTH favorece la resorción y la calcitonina la inhibe; la carga mecánica estimula la formación. El desequilibrio sostenido lleva a osteoporosis.",
      source: "Ross 8e, cap. 8 (p. 249)",
    },
  ],
  clinical: [
    "Síndrome del túnel carpiano: parestesias y dolor en los tres primeros dedos y en la cara palmar; la atrofia de la eminencia tenar aparece tarde.",
    "El desgarro del supraespinoso duele en la cara lateral del hombro y debilita el inicio de la abducción.",
    "La fractura del escafoides puede causar necrosis avascular del polo proximal por su riego retrógrado.",
    "La luxación anterior del hombro puede lesionar el nervio axilar, con pérdida de sensibilidad en el deltoides y en la cara lateral del brazo.",
  ],
  questions: [
    {
      id: "msk-q1",
      subject: "anatomia",
      q: "¿Qué nervio atraviesa el túnel carpiano junto con los tendones flexores?",
      options: ["Cubital", "Mediano", "Radial", "Musculocutáneo"],
      answer: 1,
      explanation:
        "El mediano pasa por el túnel carpiano y se comprime en el síndrome del túnel carpiano. El cubital entra a la mano por el canal de Guyon, fuera de ese túnel.",
      source: "Moore 9e, cap. 3 (p. 305)",
    },
    {
      id: "msk-q2",
      subject: "anatomia",
      q: "¿Qué músculo del manguito rotador inicia la abducción del brazo?",
      options: [
        "Infraespinoso",
        "Subescapular",
        "Supraespinoso",
        "Redondo menor",
      ],
      answer: 2,
      explanation:
        "El supraespinoso inicia los primeros grados de abducción y luego lo ayuda el deltoides. El infraespinoso y el redondo menor rotan externamente, y el subescapular rota internamente.",
      source: "Moore 9e, cap. 3 (p. 305)",
    },
    {
      id: "msk-q3",
      subject: "histologia",
      q: "¿De qué células derivan los osteoclastos?",
      options: [
        "Osteoblastos",
        "Células mesenquimales",
        "Fusión de monocitos",
        "Condrocitos",
      ],
      answer: 2,
      explanation:
        "Los osteoclastos son sincitios multinucleados formados por fusión de monocitos y macrófagos. Los osteoblastos, de origen mesenquimal, forman hueso.",
      source: "Ross 8e, cap. 8 (p. 249)",
    },
    {
      id: "msk-q4",
      subject: "histologia",
      q: "¿Qué estructura ocupa el centro del osteón?",
      options: [
        "Conducto de Havers",
        "Conducto de Volkmann",
        "Línea cementante",
        "Laguna de Howship",
      ],
      answer: 0,
      explanation:
        "El conducto de Havers lleva vasos y nervios en el eje del osteón. Los de Volkmann lo conectan de forma transversal y las lagunas de Howship son excavaciones de resorción.",
      source: "Ross 8e, cap. 8 (p. 249)",
    },
    {
      id: "msk-q5",
      subject: "fisiologia",
      q: "En el acoplamiento excitación-contracción del músculo esquelético, el calcio se une a...",
      options: ["Tropomiosina", "Troponina C", "Miosina", "Calmodulina"],
      answer: 1,
      explanation:
        "El Ca2+ se une a la troponina C y desplaza la tropomiosina para exponer los sitios de actina. La calmodulina participa en el músculo liso, no en el esquelético.",
      source: "Guyton 12e, cap. 7",
    },
    {
      id: "msk-q6",
      subject: "fisiologia",
      q: "Durante la contracción del sarcómero, ¿qué estructura conserva su longitud?",
      options: [
        "La banda I",
        "La zona H",
        "La banda A",
        "La distancia entre líneas Z",
      ],
      answer: 2,
      explanation:
        "La banda A corresponde a la longitud de los filamentos de miosina y no cambia; la banda I y la zona H se acortan al deslizarse la actina.",
      source: "Guyton 12e, cap. 6",
    },
  ],
  flashcards: [
    {
      id: "msk-f1",
      subject: "anatomia",
      front: "Raíces del plexo braquial",
      back: "Ramos anteriores de C5 a T1.",
      source: "Moore 9e, cap. 3 (p. 305)",
    },
    {
      id: "msk-f2",
      subject: "anatomia",
      front: "Músculos del manguito rotador (SITS)",
      back: "Supraespinoso, infraespinoso, redondo menor y subescapular.",
      source: "Moore 9e, cap. 3 (p. 305)",
    },
    {
      id: "msk-f3",
      subject: "histologia",
      front: "Unidad estructural del hueso compacto",
      back: "El osteón o sistema de Havers, con laminillas concéntricas alrededor de un conducto central.",
      source: "Ross 8e, cap. 8 (p. 249)",
    },
    {
      id: "msk-f4",
      subject: "histologia",
      front: "Célula que reabsorbe hueso y su origen",
      back: "El osteoclasto, un sincitio formado por fusión de monocitos y macrófagos.",
      source: "Ross 8e, cap. 8 (p. 249)",
    },
    {
      id: "msk-f5",
      subject: "fisiologia",
      front: "Bandas del sarcómero que se acortan al contraerse",
      back: "La banda I y la zona H; la banda A permanece constante.",
      source: "Guyton 12e, cap. 6",
    },
    {
      id: "msk-f6",
      subject: "anatomia",
      front: "Nervio más grueso del cuerpo y sus raíces",
      back: "El nervio ciático, formado por L4 a S3.",
      source: "Moore 9e, cap. 7 (p. 1097)",
    },
  ],
}, musculoesqueleticoExtra);
