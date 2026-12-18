import type { SystemModule } from "../../types";
import { withExtra } from "./merge.ts";
import { sangreInmuneExtra } from "./sangre-inmune.extra.ts";

export const sangreInmune: SystemModule = withExtra({
  id: "sangre-inmune",
  name: "Sangre e inmunidad",
  short: "Sangre y defensas",
  emoji: "🩸",
  tagline:
    "Sangre e inmunidad: transporte, defensa y coagulación en un solo sistema.",
  anatomia: [
    {
      term: "Órganos linfáticos primarios y secundarios",
      essential:
        "Los primarios (médula ósea y timo) producen y maduran linfocitos; los secundarios (ganglios, bazo y MALT) los activan y alojan.",
      detail:
        "El timo alcanza su máximo en la infancia y luego se involuciona. El MALT incluye amígdalas y placas de Peyer.",
      source: "Ross 8e, cap. 14 (p. 489)",
    },
    {
      term: "Bazo",
      essential:
        "Órgano linfático más grande, situado en el hipocondrio izquierdo. Filtra la sangre, destruye eritrocitos envejecidos y monta respuestas inmunes.",
      detail:
        "La pulpa blanca contiene linfocitos alrededor de arteriolas; la roja, sinusoides con macrófagos. Su ausencia aumenta el riesgo de infección por bacterias encapsuladas.",
      source: "Ross 8e, cap. 14 (p. 489)",
    },
    {
      term: "Médula ósea y sitios de punción",
      essential:
        "La médula ósea roja es el sitio principal de hematopoyesis en el adulto; se obtiene por punción de la cresta ilíaca posterior o del esternón.",
      detail:
        "En el adulto la hematopoyesis se concentra en esternón, vértebras, costillas, pelvis y extremos proximales del fémur. La eritropoyetina renal estimula la producción de eritrocitos.",
      source: "Ross 8e, cap. 10 (p. 307)",
    },
  ],
  histologia: [
    {
      term: "Eritrocitos",
      essential:
        "Células anucleadas, bicóncavas y flexibles, llenas de hemoglobina; viven unos 120 días y se destruyen en bazo e hígado.",
      detail:
        "La forma bicóncava aumenta la superficie de intercambio y permite deformarse en los capilares. Su membrana tiene espectrina y otras proteínas que mantienen la forma.",
      source: "Ross 8e, cap. 10 (p. 307)",
    },
    {
      term: "Leucocitos",
      essential:
        "Se dividen en granulocitos (neutrófilos, eosinófilos y basófilos) y agranulocitos (linfocitos y monocitos).",
      detail:
        "El neutrófilo es el más abundante y fagocita bacterias; el eosinófilo ataca parásitos y modula la alergia; el basófilo libera histamina.",
      source: "Ross 8e, cap. 10 (p. 307)",
    },
    {
      term: "Plaquetas y plasma",
      essential:
        "Las plaquetas son fragmentos anucleados de megacariocitos que forman el tapón hemostático. El plasma es la matriz líquida de la sangre, con agua, proteínas y solutos.",
      detail:
        "Las plaquetas miden 2 a 4 µm y contienen gránulos alfa y densos. Las proteínas plasmáticas principales son albúmina, globulinas y fibrinógeno.",
      source: "Ross 8e, cap. 10 (p. 307)",
    },
  ],
  fisiologia: [
    {
      term: "Hemostasia y coagulación",
      essential:
        "La hemostasia detiene la hemorragia en tres fases: vasoconstricción, tapón plaquetario y coagulación con fibrina.",
      detail:
        "La vía extrínseca se activa por el factor tisular y la intrínseca por contacto; ambas convergen en la vía común. La vitamina K es necesaria para los factores II, VII, IX y X.",
      source: "Guyton 12e, unidad VI",
    },
    {
      term: "Grupos sanguíneos ABO y Rh",
      essential:
        "El sistema ABO se basa en antígenos A y B en el eritrocito y anticuerpos naturales contra el antígeno ausente. El Rh se refiere al antígeno D.",
      detail:
        "El grupo O no tiene antígenos A ni B y posee anti-A y anti-B; el AB tiene ambos antígenos y ningún anticuerpo. El donador universal de eritrocitos es O negativo.",
      source: "Guyton 12e, unidad VI",
    },
    {
      term: "Inmunidad innata y adaptativa",
      essential:
        "La innata responde rápido y sin memoria (barreras, fagocitos, complemento); la adaptativa es específica y con memoria, mediada por linfocitos T y B.",
      detail:
        "Los linfocitos T maduran en el timo y reconocen antígenos presentados por MHC; los B maduran en la médula ósea y se diferencian en células plasmáticas que secretan anticuerpos.",
      source: "Guyton 12e, unidad VI",
    },
  ],
  clinical: [
    "La enfermedad hemolítica del recién nacido por Rh se previene con inmunoglobulina anti-D en la madre Rh negativa.",
    "La esplenectomía aumenta el riesgo de sepsis por bacterias encapsuladas (neumococo, meningococo y Haemophilus); se recomienda vacunar.",
    "La neutropenia grave predispone a infecciones bacterianas fulminantes y obliga a buscar su causa.",
    "Un ganglio linfático duro, indoloro y mayor de 1 cm, persistente, obliga a descartar neoplasia.",
  ],
  questions: [
    {
      id: "san-q1",
      subject: "histologia",
      q: "¿Cuánto viven aproximadamente los eritrocitos en circulación?",
      options: ["7 días", "30 días", "120 días", "1 año"],
      answer: 2,
      explanation:
        "El eritrocito circula unos 120 días y luego se destruye en bazo e hígado. Las otras cifras son demasiado cortas o largas para un eritrocito maduro.",
      source: "Ross 8e, cap. 10 (p. 307)",
    },
    {
      id: "san-q2",
      subject: "histologia",
      q: "¿Cuál es el leucocito más abundante en sangre periférica?",
      options: ["Linfocito", "Neutrófilo", "Eosinófilo", "Monocito"],
      answer: 1,
      explanation:
        "El neutrófilo representa aproximadamente 60 a 70 % de los leucocitos. El linfocito es el segundo y el basófilo el más escaso.",
      source: "Ross 8e, cap. 10 (p. 307)",
    },
    {
      id: "san-q3",
      subject: "anatomia",
      q: "¿Qué órgano filtra la sangre y destruye eritrocitos envejecidos?",
      options: ["Timo", "Ganglio linfático", "Bazo", "Médula ósea"],
      answer: 2,
      explanation:
        "El bazo filtra la sangre en su pulpa roja y elimina eritrocitos viejos. El timo madura linfocitos T y el ganglio filtra linfa, no sangre.",
      source: "Ross 8e, cap. 14 (p. 489)",
    },
    {
      id: "san-q4",
      subject: "fisiologia",
      q: "En el adulto, ¿qué órgano produce la mayor parte de la eritropoyetina?",
      options: ["Hígado", "Bazo", "Médula ósea", "Riñón"],
      answer: 3,
      explanation:
        "El riñón produce eritropoyetina en respuesta a la hipoxia; el hígado aporta una fracción menor en el adulto. La médula ósea responde a la hormona, pero no la produce.",
      source: "Guyton 12e, unidad VI",
    },
    {
      id: "san-q5",
      subject: "fisiologia",
      q: "¿Qué célula secreta los anticuerpos?",
      options: [
        "Linfocito T citotóxico",
        "Célula plasmática",
        "Neutrófilo",
        "Macrófago",
      ],
      answer: 1,
      explanation:
        "La célula plasmática, derivada del linfocito B, sintetiza y secreta inmunoglobulinas. El linfocito T citotóxico mata células y el macrófago fagocita.",
      source: "Guyton 12e, unidad VI",
    },
    {
      id: "san-q6",
      subject: "clinica",
      q: "Una mujer Rh negativa se sensibiliza con sangre Rh positiva. ¿Qué anticuerpo causa la enfermedad hemolítica del recién nacido?",
      options: ["Anti-A", "Anti-B", "Anti-D", "Anti-M"],
      answer: 2,
      explanation:
        "El antígeno D induce anti-D, responsable de la enfermedad hemolítica del recién nacido y de las reacciones transfusionales. Anti-A y anti-B corresponden al sistema ABO.",
      source: "Guyton 12e, unidad VI",
    },
  ],
  flashcards: [
    {
      id: "san-f1",
      subject: "histologia",
      front: "Forma y vida media del eritrocito",
      back: "Disco bicóncavo anucleado, unos 120 días en circulación.",
      source: "Ross 8e, cap. 10 (p. 307)",
    },
    {
      id: "san-f2",
      subject: "anatomia",
      front: "Órganos linfáticos primarios",
      back: "Médula ósea y timo; allí los linfocitos se generan y maduran.",
      source: "Ross 8e, cap. 14 (p. 489)",
    },
    {
      id: "san-f3",
      subject: "fisiologia",
      front: "Fases de la hemostasia",
      back: "Vasoconstricción, tapón plaquetario y coagulación con fibrina.",
      source: "Guyton 12e, unidad VI",
    },
    {
      id: "san-f4",
      subject: "fisiologia",
      front: "Grupo A: antígenos y anticuerpos",
      back: "Antígeno A en el eritrocito y anti-B en el plasma.",
      source: "Guyton 12e, unidad VI",
    },
    {
      id: "san-f5",
      subject: "histologia",
      front: "Origen de las plaquetas",
      back: "Fragmentos de megacariocitos de la médula ósea.",
      source: "Ross 8e, cap. 10 (p. 307)",
    },
    {
      id: "san-f6",
      subject: "anatomia",
      front: "¿Dónde se hace la punción de médula ósea en el adulto?",
      back: "En la cresta ilíaca posterior; el esternón es una alternativa.",
      source: "Ross 8e, cap. 10 (p. 307)",
    },
  ],
}, sangreInmuneExtra);
