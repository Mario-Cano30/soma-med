import type { SystemModule } from "../../types";
import { withExtra } from "./merge.ts";
import { sentidosExtra } from "./sentidos.extra.ts";

export const sentidos: SystemModule = withExtra({
  id: "sentidos",
  name: "Órganos de los sentidos",
  short: "Ojo y oído",
  emoji: "👁️",
  tagline: "Cómo el ojo y el oído convierten el mundo en señales nerviosas.",
  anatomia: [
    {
      term: "Capas del ojo",
      essential:
        "El ojo tiene tres capas: fibrosa (córnea y esclera), vascular (úvea: coroides, cuerpo ciliar e iris) y neural (retina).",
      detail:
        "La córnea es avascular y transparente; el iris regula la pupila, y el cuerpo ciliar produce el humor acuoso y ajusta el cristalino.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      term: "Oído externo y medio",
      essential:
        "El oído externo conduce el sonido al tímpano, y el oído medio lo transmite por los huesecillos martillo, yunque y estribo hasta la ventana oval.",
      detail:
        "La trompa faringotimpánica comunica el oído medio con la nasofaringe y equilibra la presión; su disposición horizontal en niños favorece la otitis media.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      term: "Oído interno",
      essential:
        "El oído interno aloja la cóclea, órgano de la audición, y el vestíbulo con los canales semicirculares, órgano del equilibrio.",
      detail:
        "El laberinto membranoso contiene endolinfa y flota en perilinfa; el órgano de Corti descansa sobre la membrana basilar dentro del conducto coclear.",
      source: "Ross 8e, cap. 25 (p. 999)",
    },
  ],
  histologia: [
    {
      term: "Retina y fotorreceptores",
      essential:
        "La retina tiene diez capas; los conos y bastones son los fotorreceptores, y la señal viaja hacia células bipolares y ganglionares.",
      detail:
        "Los conos dan color y alta agudeza y predominan en la fóvea; los bastones, más sensibles, sirven para la visión en penumbra. La luz atraviesa las capas internas antes de llegar a los fotorreceptores.",
      source: "Ross 8e, cap. 24 (p. 961)",
    },
    {
      term: "Órgano de Corti",
      essential:
        "El órgano de Corti tiene células ciliadas internas y externas apoyadas en la membrana basilar y cubiertas por la membrana tectorial.",
      detail:
        "Las internas forman una sola fila y reciben casi toda la inervación aferente; las externas, tres filas, amplifican el estímulo. El movimiento de los cilios abre canales de potasio.",
      source: "Ross 8e, cap. 25 (p. 999)",
    },
    {
      term: "Gusto y olfato",
      essential:
        "Los botones gustativos se alojan en las papilas linguales y el epitelio olfatorio contiene neuronas bipolares con cilios.",
      detail:
        "Las papilas circunvaladas, fungiformes y foliadas tienen botones; las filiformes no. Las neuronas olfatorias se regeneran y proyectan directo al bulbo olfatorio.",
      source: "Ross 8e, cap. 16 (p. 583)",
    },
  ],
  fisiologia: [
    {
      term: "Vía visual",
      essential:
        "La luz estimula los fotorreceptores y la señal viaja por el nervio óptico; en el quiasma cruzan las fibras nasales y la vía sigue por la cintilla óptica hasta el cuerpo geniculado lateral y la corteza occipital.",
      detail:
        "El campo visual derecho se procesa en el hemisferio izquierdo. Una lesión posquiasmática produce hemianopsia homónima contralateral.",
      source: "Guyton 12e, unidad X",
    },
    {
      term: "Audición",
      essential:
        "El sonido se transmite por el tímpano y los huesecillos hasta la cóclea, donde las células ciliadas transforman la vibración en impulsos del nervio vestibulococlear.",
      detail:
        "La membrana basilar es más estrecha en la base (agudos) y ancha en el ápice (graves); esa tonotopía se conserva hasta la corteza auditiva.",
      source: "Guyton 12e, unidad X",
    },
    {
      term: "Equilibrio vestibular",
      essential:
        "Los canales semicirculares detectan aceleración angular, y el utrículo y el sáculo detectan gravedad y aceleración lineal.",
      detail:
        "Las crestas ampulares responden al movimiento de la endolinfa y las máculas usan otolitos; la información viaja por el nervio vestibular y se integra con la visión y la propiocepción.",
      source: "Guyton 12e, unidad X",
    },
  ],
  clinical: [
    "Glaucoma: el aumento de la presión intraocular daña el nervio óptico; en el glaucoma de ángulo abierto se obstruye la malla trabecular y la pérdida de campo visual empieza por la periferia.",
    "Catarata: la opacidad del cristalino reduce la visión y se trata con cirugía; es una de las principales causas de ceguera reversible en el mundo.",
    "Otitis media: la infección del oído medio es común en niños por la trompa faringotimpánica corta y horizontal; produce hipoacusia de conducción.",
    "Presbiacusia: la pérdida auditiva neurosensorial de las frecuencias agudas aparece con la edad por degeneración de células ciliadas y del nervio.",
  ],
  questions: [
    {
      id: "sen-q1",
      subject: "anatomia",
      q: "¿Qué capa del ojo es vascular y comprende coroides, cuerpo ciliar e iris?",
      options: ["La esclera", "La úvea", "La retina neural", "La conjuntiva"],
      answer: 1,
      explanation:
        "La úvea es la capa media vascular; la esclera es fibrosa y la retina neural es la capa interna. La conjuntiva cubre la superficie anterior del ojo.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      id: "sen-q2",
      subject: "anatomia",
      q: "¿Qué huesecillo del oído medio se apoya en la ventana oval?",
      options: ["Martillo", "Yunque", "Estribo", "Trompa faringotimpánica"],
      answer: 2,
      explanation:
        "La cadena es martillo, yunque y estribo; la base del estribo transmite la vibración a la ventana oval. La trompa faringotimpánica ventila el oído medio.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      id: "sen-q3",
      subject: "histologia",
      q: "¿Qué fotorreceptores concentra la fóvea y permiten la visión de color?",
      options: [
        "Los bastones",
        "Los conos",
        "Las células ganglionares",
        "Las células horizontales",
      ],
      answer: 1,
      explanation:
        "La fóvea tiene solo conos y es el punto de máxima agudeza visual. Los bastones predominan en la periferia y sirven para la visión en penumbra.",
      source: "Ross 8e, cap. 24 (p. 961)",
    },
    {
      id: "sen-q4",
      subject: "histologia",
      q: "¿Dónde se encuentran los botones gustativos?",
      options: [
        "En el epitelio olfatorio",
        "En la mucosa del paladar duro exclusivamente",
        "En los senos paranasales",
        "En el epitelio de las papilas linguales",
      ],
      answer: 3,
      explanation:
        "Los botones gustativos están en las papilas circunvaladas, fungiformes y foliadas. Las filiformes no tienen botones y aportan sensación táctil.",
      source: "Ross 8e, cap. 16 (p. 583)",
    },
    {
      id: "sen-q5",
      subject: "fisiologia",
      q: "En el quiasma óptico, ¿qué fibras cruzan al lado contrario?",
      options: [
        "Las de la retina nasal",
        "Las de la retina temporal",
        "Solo las de la fóvea",
        "Las del cuerpo geniculado lateral",
      ],
      answer: 0,
      explanation:
        "Las fibras nasales cruzan porque provienen del campo visual temporal; las temporales siguen ipsilaterales. Así cada hemisferio recibe el campo visual contrario.",
      source: "Guyton 12e, unidad X",
    },
    {
      id: "sen-q6",
      subject: "clinica",
      q: "¿Cuál es el mecanismo del glaucoma de ángulo abierto?",
      options: [
        "La opacidad del cristalino",
        "El desprendimiento de la retina",
        "La obstrucción del drenaje del humor acuoso por la malla trabecular",
        "El déficit de vitamina A en los fotorreceptores",
      ],
      answer: 2,
      explanation:
        "El humor acuoso no drena y la presión intraocular sube, lo que daña el nervio óptico. La catarata es opacidad del cristalino y el déficit de vitamina A causa ceguera nocturna.",
      source: "Guyton 12e, unidad X",
    },
  ],
  flashcards: [
    {
      id: "sen-f1",
      subject: "anatomia",
      front: "Medios refractivos del ojo, de anterior a posterior",
      back: "Córnea, humor acuoso, cristalino y humor vítreo.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      id: "sen-f2",
      subject: "anatomia",
      front:
        "¿Qué estructuras forman la cadena de huesecillos y a dónde llega su vibración?",
      back: "Martillo, yunque y estribo; el estribo transmite a la ventana oval de la cóclea.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      id: "sen-f3",
      subject: "histologia",
      front: "¿Qué hace especial a la fóvea?",
      back: "Es una depresión de la mácula con solo conos y la máxima agudeza visual.",
      source: "Ross 8e, cap. 24 (p. 961)",
    },
    {
      id: "sen-f4",
      subject: "histologia",
      front:
        "Diferencia entre células ciliadas internas y externas del órgano de Corti",
      back: "Las internas forman una fila y llevan casi toda la información al nervio; las externas forman tres filas y amplifican el sonido.",
      source: "Ross 8e, cap. 25 (p. 999)",
    },
    {
      id: "sen-f5",
      subject: "fisiologia",
      front: "¿Qué detectan los canales semicirculares?",
      back: "La aceleración angular o rotación de la cabeza; el utrículo y el sáculo detectan gravedad y aceleración lineal.",
      source: "Guyton 12e, unidad X",
    },
    {
      id: "sen-f6",
      subject: "clinica",
      front:
        "¿Cómo se distingue una hipoacusia de conducción de una neurosensorial?",
      back: "La de conducción afecta oído externo o medio y suele mejorar con tratamiento; la neurosensorial lesiona células ciliadas o nervio VIII y suele ser irreversible.",
      source: "Guyton 12e, unidad X",
    },
  ],
}, sentidosExtra);
