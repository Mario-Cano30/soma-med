import type { SystemModule } from "../../types";
import { withExtra } from "./merge.ts";
import { tegumentarioExtra } from "./tegumentario.extra.ts";

export const tegumentario: SystemModule = withExtra({
  id: "tegumentario",
  name: "Sistema tegumentario",
  short: "Piel y anexos",
  emoji: "🩹",
  tagline:
    "La piel es el órgano más grande: barrera, termostato y escaparate de enfermedades sistémicas.",
  guide: {
    what: "La piel y sus anexos forman el órgano más extenso del cuerpo: epidermis queratinizada, dermis de colágeno y elastina, hipodermis adiposa y anexos como pelo, uñas y glándulas.",
    why: "Es la primera barrera frente al ambiente y participa en termorregulación, sensibilidad, síntesis de vitamina D y en la expresión cutánea de enfermedades sistémicas.",
    how: "Los queratinocitos basales se dividen y ascienden mientras acumulan queratina y lípidos hasta formar la capa córnea, que se descama en unas cuatro semanas. La dermis nutre la epidermis por difusión desde sus plexos vasculares y aporta sostén mecánico. El hipotálamo ajusta el flujo cutáneo y la sudoración según la temperatura central, y los receptores cutáneos informan tacto, presión, dolor y temperatura. La barrera lipídica limita la pérdida de agua, y la radiación UVB inicia la síntesis de vitamina D.",
    traps:
      "Confundir epidermis con dermis al asignar el colágeno; creer que el estrato lúcido existe en toda la piel; olvidar que el melanoma también aparece en uña y mucosa; y aplicar porcentajes pediátricos de la regla de los nueve a un adulto.",
    keyRule:
      "De fuera adentro: córneo, granuloso, espinoso, basal, dermis papilar, reticular e hipodermis.",
    clinical:
      "En una quemadura extensa de espesor parcial se pierde la barrera y el paciente deshidrata, se enfría y se infecta; el área se calcula con la regla de los nueve y el aporte hídrico con Parkland.",
  },
  physiology:
    "La piel pesa alrededor de 4 kg y cubre de 1.5 a 2 metros cuadrados. Su flujo sanguíneo basal es bajo, cerca de 0.3 L por minuto, pero en calor extremo puede subir a 7 u 8 L por minuto: es el radiador más potente del organismo. El hipotálamo anterior compara la temperatura central con un punto de ajuste cercano a 37 grados y responde con vasodilatación cutánea y sudoración, mediada por fibras simpáticas colinérgicas; en el frío, la vasoconstricción y el intercambio contracorriente de los plexos conservan el calor central. La evaporación de un litro de sudor retira unas 580 kcal, de modo que la sudoración máxima, cercana a 1.5 L por hora, puede disipar más de 800 kcal por hora mientras la humedad ambiental lo permita.\n\nLa barrera vive en el estrato córneo: corneocitos unidos por corneodesmosomas y rodeados de ceramidas, colesterol y ácidos grasos libres que vierten los cuerpos lamelares del estrato granuloso. La pérdida transepidérmica de agua en reposo es de 300 a 400 mL al día; cuando la barrera falla, como en quemaduras, dermatitis o psoriasis, esa cifra se multiplica y aparecen deshidratación, hipotermia y puerta de entrada para bacterias. La misma epidermis es un órgano endocrino: la UVB de 290 a 315 nm convierte el 7-dehidrocolesterol en colecalciferol, el hígado lo 25-hidroxila y el riñón lo 1-alfa-hidroxila hasta calcitriol, que regula la absorción intestinal de calcio y el hueso.\n\nLa renovación epidérmica completa tarda unas cuatro semanas y se acelera en la psoriasis. Tras una herida, la hemostasia ocurre en minutos, la inflamación domina los primeros tres días, la proliferación con fibroblastos, angiogénesis y epitelización ocupa de días a semanas, y la remodelación con recambio de colágeno tipo III por tipo I puede durar hasta un año. La contracción final la realizan los miofibroblastos, y el exceso de esa contracción produce cicatrices hipertróficas o queloides.",
  mnemonics: [
    {
      title: "Estratos epidérmicos de profundo a superficial",
      code: "Buenos Estudiantes Ganan Libros Completos",
      detail: "Basal, Espinoso, Granuloso, Lúcido (solo piel gruesa) y Córneo.",
    },
    {
      title: "Regla de los nueve del adulto",
      code: "9-9-18-18-18-1",
      detail:
        "Cabeza 9, cada brazo 9, cada pierna 18, tronco anterior 18, tronco posterior 18 y periné 1.",
    },
    {
      title: "ABCDE del melanoma",
      code: "Asimetría, Borde, Color, Diámetro, Evolución",
      detail:
        "Borde irregular, color heterogéneo, diámetro mayor de 6 mm y cualquier cambio en el tiempo obligan a biopsia.",
    },
    {
      title: "Fases del ciclo del pelo",
      code: "Anágeno crece, Catágeno involuciona, Telógeno cae",
      detail:
        "El anágeno dura de 2 a 6 años en el cuero cabelludo; el efluvio telógeno aparece semanas después de un estrés fisiológico.",
    },
  ],
  anatomia: [
    {
      term: "Capas de la piel",
      essential:
        "La piel se organiza en epidermis epitelial, dermis conjuntiva e hipodermis adiposa. La hipodermis, o tejido subcutáneo, une la piel a la fascia profunda.",
      detail:
        "El espesor varía por región: es máximo en palmas y plantas y mínimo en los párpados. La hipodermis participa en el aislamiento térmico y en la reserva energética.",
      source: "Nielsen, cap. 3 (p. 24)",
    },
    {
      term: "Anexos cutáneos",
      essential:
        "El folículo piloso, las glándulas sebáceas y sudoríparas y las uñas son derivados epidérmicos que se invaginan en la dermis.",
      detail:
        "El folículo piloso produce el pelo y aloja el músculo erector; las uñas protegen la falange distal y mejoran la precisión. Las glándulas sebáceas desembocan en el folículo.",
      source: "Nielsen, cap. 3 (p. 24)",
    },
    {
      term: "Inervación y vascularización cutáneas",
      essential:
        "La piel recibe plexos vasculares superficiales y profundos y una rica red sensitiva: terminaciones libres, corpúsculos de Meissner y de Pacini y discos de Merkel.",
      detail:
        "Meissner detecta el tacto fino en la piel lampiña; Pacini, la presión y la vibración en profundidad. Los dermatomas permiten localizar lesiones nerviosas.",
      source: "Ross 8e, cap. 15 (p. 541)",
    },
  ],
  histologia: [
    {
      term: "Estratos de la epidermis",
      essential:
        "De profundo a superficial: basal, espinoso, granuloso, lúcido y córneo. El lúcido solo aparece en la piel gruesa de palmas y plantas.",
      detail:
        "El estrato basal contiene las células madre; el córneo, queratina muerta que forma la barrera. El recambio completo tarda unas cuatro semanas.",
      source: "Ross 8e, cap. 15 (p. 541)",
    },
    {
      term: "Queratinocitos y queratinización",
      essential:
        "El queratinocito es la célula dominante de la epidermis y madura desde la basal hasta el estrato córneo acumulando queratina.",
      detail:
        "En el estrato granuloso aparecen gránulos de queratohialina y cuerpos lamelares que impermeabilizan. La descamación final libera corneocitos.",
      source: "Ross 8e, cap. 15 (p. 541)",
    },
    {
      term: "Dermis papilar y reticular",
      essential:
        "La dermis papilar, superficial, tiene conjuntivo laxo y capilares; la reticular, profunda, tiene haces densos de colágeno tipo I y elastina.",
      detail:
        "Las papilas dérmicas aumentan la superficie de anclaje con la epidermis. La pérdida de elastina con la edad produce arrugas.",
      source: "Ross 8e, cap. 15 (p. 541)",
    },
  ],
  fisiologia: [
    {
      term: "Barrera cutánea",
      essential:
        "La capa córnea y los lípidos intercelulares impiden la pérdida de agua y el paso de microorganismos y tóxicos.",
      detail:
        "La pérdida insensible de agua por la piel es de unos 300 a 400 mL al día. Las quemaduras extensas rompen la barrera y provocan deshidratación e infección.",
      source: "Ross 8e, cap. 15 (p. 541)",
    },
    {
      term: "Termorregulación cutánea",
      essential:
        "La piel disipa calor mediante vasodilatación cutánea y sudoración; en el frío, la vasoconstricción conserva el calor.",
      detail:
        "La evaporación del sudor enfría; la humedad ambiental alta la reduce. El hipotálamo integra señales centrales y periféricas.",
      source: "Guyton 12e, unidad XIII",
    },
    {
      term: "Síntesis de vitamina D",
      essential:
        "La radiación UVB convierte el 7-dehidrocolesterol epidérmico en colecalciferol (vitamina D3), que luego se activa en hígado y riñón.",
      detail:
        "La vitamina D regula la absorción de calcio y el hueso. La exposición solar breve basta; el exceso solo añade riesgo de daño cutáneo.",
      source: "Guyton 12e, unidad XIV",
    },
  ],
  clinical: [
    "Regla de los nueve de Wallace en el adulto: cabeza 9 %, cada brazo 9 %, cada pierna 18 %, tronco anterior 18 %, tronco posterior 18 % y periné 1 %.",
    "Melanoma: aplica ABCDE (asimetría, bordes irregulares, color variado, diámetro mayor de 6 mm y evolución).",
    "Las úlceras por presión aparecen en prominencias óseas (sacro, talones, trocánter) por presión mantenida e isquemia.",
    "La psoriasis muestra placas eritematoescamosas por recambio epidérmico acelerado, con estrato córneo engrosado y paraqueratosis.",
  ],
  questions: [
    {
      id: "teg-q1",
      subject: "histologia",
      q: "¿Qué estrato epidérmico contiene las células madre que se dividen para renovar la epidermis?",
      options: ["Córneo", "Granuloso", "Basal", "Lúcido"],
      answer: 2,
      explanation:
        "El estrato basal o germinativo está en contacto con la membrana basal y alberga las células madre. El córneo son células muertas y el lúcido solo existe en la piel gruesa.",
      source: "Ross 8e, cap. 15 (p. 541)",
    },
    {
      id: "teg-q2",
      subject: "histologia",
      q: "¿En qué región se encuentra el estrato lúcido?",
      options: [
        "Palmas y plantas",
        "Piel fina de la cara",
        "Cuero cabelludo",
        "Dorso de la mano",
      ],
      answer: 0,
      explanation:
        "El estrato lúcido es una capa extra y clara propia de la piel gruesa de palmas y plantas. En la piel fina no se distingue.",
      source: "Ross 8e, cap. 15 (p. 541)",
    },
    {
      id: "teg-q3",
      subject: "anatomia",
      q: "La hipodermis está formada principalmente por...",
      options: [
        "Epitelio estratificado y queratina",
        "Cartílago hialino",
        "Tejido adiposo y conjuntivo laxo",
        "Músculo liso y elastina",
      ],
      answer: 2,
      explanation:
        "La hipodermis es tejido subcutáneo: adipocitos y conjuntivo laxo que aíslan y amortiguan. El epitelio queratinizado corresponde a la epidermis.",
      source: "Nielsen, cap. 3 (p. 24)",
    },
    {
      id: "teg-q4",
      subject: "anatomia",
      q: "¿Dónde desembocan las glándulas sebáceas?",
      options: [
        "En la superficie de la piel sin conducto",
        "En las glándulas sudoríparas ecrinas",
        "En la matriz ungueal",
        "En el folículo piloso",
      ],
      answer: 3,
      explanation:
        "Las glándulas sebáceas son holocrinas y vierten el sebo en el folículo piloso; abundan en cara y tronco y faltan en palmas y plantas. Las ecrinas tienen su propio conducto hacia la superficie.",
      source: "Ross 8e, cap. 15 (p. 541)",
    },
    {
      id: "teg-q5",
      subject: "fisiologia",
      q: "La principal barrera contra la pérdida de agua y la entrada de microorganismos reside en...",
      options: [
        "El estrato córneo con sus lípidos intercelulares",
        "La dermis reticular",
        "La hipodermis",
        "El plexo vascular profundo",
      ],
      answer: 0,
      explanation:
        "Los corneocitos y los lípidos laminares de la capa córnea forman la barrera. La dermis aporta sostén y la hipodermis aislamiento, pero no son la barrera principal.",
      source: "Ross 8e, cap. 15 (p. 541)",
    },
    {
      id: "teg-q6",
      subject: "fisiologia",
      q: "La vitamina D3 se sintetiza en la piel a partir de...",
      options: [
        "Colesterol LDL",
        "7-dehidrocolesterol",
        "Ácido araquidónico",
        "Retinol",
      ],
      answer: 1,
      explanation:
        "La UVB transforma el 7-dehidrocolesterol en colecalciferol; después el hígado y el riñón lo activan. El retinol es la vitamina A y no es el precursor de la D.",
      source: "Guyton 12e, unidad XIV",
    },
  ],
  flashcards: [
    {
      id: "teg-f1",
      subject: "anatomia",
      front: "Capas de la piel de superficial a profunda",
      back: "Epidermis, dermis e hipodermis.",
      source: "Nielsen, cap. 3 (p. 24)",
    },
    {
      id: "teg-f2",
      subject: "anatomia",
      front:
        "¿Qué anexo cutáneo protege la falange distal y mejora la precisión?",
      back: "La uña, producida por la matriz ungueal.",
      source: "Nielsen, cap. 3 (p. 24)",
    },
    {
      id: "teg-f3",
      subject: "histologia",
      front: "Estratos de la epidermis en orden, de profundo a superficial",
      back: "Basal, espinoso, granuloso, lúcido y córneo.",
      source: "Ross 8e, cap. 15 (p. 541)",
    },
    {
      id: "teg-f4",
      subject: "histologia",
      front: "¿De qué estructura embrionaria derivan los melanocitos?",
      back: "De la cresta neural; migran a la epidermis y producen melanina.",
      source: "Ross 8e, cap. 15 (p. 541)",
    },
    {
      id: "teg-f5",
      subject: "fisiologia",
      front: "¿Cómo disipa calor la piel?",
      back: "Vasodilatación cutánea y sudoración con evaporación.",
      source: "Guyton 12e, unidad XIII",
    },
    {
      id: "teg-f6",
      subject: "fisiologia",
      front: "Precursor cutáneo de la vitamina D",
      back: "El 7-dehidrocolesterol, convertido por UVB en colecalciferol.",
      source: "Guyton 12e, unidad XIV",
    },
  ],
}, tegumentarioExtra);
