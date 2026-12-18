import type { SystemModule } from "../../types";
import { withExtra } from "./merge.ts";
import { endocrinoExtra } from "./endocrino.extra.ts";

export const endocrino: SystemModule = withExtra({
  id: "endocrino",
  name: "Sistema endocrino",
  short: "Hormonas y glándulas",
  emoji: "⚗️",
  tagline: "Mensajeros químicos que ajustan metabolismo, crecimiento y estrés.",
  anatomia: [
    {
      term: "Hipófisis y silla turca",
      essential:
        "La hipófisis descansa en la silla turca del esfenoides, bajo el hipotálamo, unida a él por el tallo hipofisario.",
      detail:
        "Se divide en adenohipófisis (anterior) y neurohipófisis (posterior); la duramadre forma el diafragma de la silla y la carótida interna corre a cada lado, en el seno cavernoso.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      term: "Tiroides y paratiroides",
      essential:
        "La glándula tiroides abraza la tráquea con dos lóbulos unidos por un istmo, y las paratiroides se sitúan en la cara posterior de cada lóbulo.",
      detail:
        "Las paratiroides suelen ser cuatro glándulas pequeñas; su lesión accidental en la cirugía tiroidea causa hipocalcemia.",
      source: "Moore 9e, cap. 9 (p. 1578)",
    },
    {
      term: "Glándulas suprarrenales",
      essential:
        "Las suprarrenales son retroperitoneales y se apoyan sobre el polo superior de cada riñón.",
      detail:
        "La derecha es piramidal y la izquierda semilunar; corteza y médula tienen origen y hormonas distintas, y la médula recibe inervación simpática preganglionar.",
      source: "Moore 9e, cap. 5 (p. 707)",
    },
  ],
  histologia: [
    {
      term: "Hipófisis: dos tejidos en una glándula",
      essential:
        "La adenohipófisis es epitelial y la neurohipófisis es tejido nervioso, por eso sus células y su origen difieren.",
      detail:
        "En la adenohipófisis hay células acidófilas (GH y prolactina), basófilas (TSH, ACTH, FSH y LH) y cromófobas; la neurohipófisis tiene pituicitos y cuerpos de Herring con vesículas.",
      source: "Ross 8e, cap. 21 (p. 801)",
    },
    {
      term: "Tiroides: folículos y células C",
      essential:
        "El tiroides se organiza en folículos llenos de coloide, donde las células foliculares producen T3 y T4.",
      detail:
        "Las células parafoliculares o C, situadas entre los folículos, secretan calcitonina, que baja el calcio sérico; el coloide es tiroglobulina yodada.",
      source: "Ross 8e, cap. 21 (p. 801)",
    },
    {
      term: "Suprarrenal: tres zonas y una médula",
      essential:
        "La corteza suprarrenal tiene tres zonas: glomerulosa (aldosterona), fasciculada (cortisol) y reticular (andrógenos).",
      detail:
        "La médula, de origen neuroectodérmico, secreta adrenalina y noradrenalina; mnemotecnia de zonas: G-F-R equivale a sal, azúcar y sexo.",
      source: "Ross 8e, cap. 21 (p. 801)",
    },
  ],
  fisiologia: [
    {
      term: "Eje hipotálamo-hipófisis y retroalimentación",
      essential:
        "El hipotálamo libera hormonas que estimulan o inhiben la adenohipófisis, y esta controla glándulas periféricas mediante retroalimentación negativa.",
      detail:
        "Ejemplo: TRH estimula TSH, que estimula T3 y T4, y el exceso de estas frena TRH y TSH. La neurohipófisis solo almacena y libera ADH y oxitocina, producidas en el hipotálamo.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      term: "Receptores de membrana y nucleares",
      essential:
        "Las hormonas proteicas actúan sobre receptores de membrana con segundos mensajeros, mientras que las esteroideas y tiroideas entran a la célula y actúan sobre receptores nucleares.",
      detail:
        "Los receptores nucleares modifican la transcripción génica y por eso su respuesta tarda horas; los de membrana responden en segundos o minutos. La insulina usa un receptor tirosina cinasa.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      term: "Insulina y glucagón",
      essential:
        "La insulina, de las células β, baja la glucosa y favorece el almacenamiento; el glucagón, de las células α, la eleva movilizando glucógeno y gluconeogénesis.",
      detail:
        "La insulina traslada GLUT4 a la membrana en músculo y tejido adiposo. La somatostatina de las células δ frena a ambas.",
      source: "Guyton 12e, unidad XIV",
    },
  ],
  clinical: [
    "Diabetes mellitus: se diagnostica con glucosa en ayuno ≥126 mg/dL, glucosa ≥200 mg/dL con síntomas o HbA1c ≥6.5%; el tipo 1 debuta con cetoacidosis y el tipo 2 suele hacerlo con hiperglucemia crónica.",
    "Enfermedad de Graves: hipertiroidismo autoinmune por anticuerpos que estimulan el receptor de TSH; cursa con bocio difuso, exoftalmos y taquicardia.",
    "Enfermedad de Addison: insuficiencia suprarrenal primaria con hiponatremia, hiperpotasemia, hipoglucemia e hiperpigmentación por exceso de ACTH.",
    "Feocromocitoma: tumor de la médula suprarrenal que libera catecolaminas y causa hipertensión paroxística con cefalea, sudoración y palpitaciones.",
  ],
  questions: [
    {
      id: "end-q1",
      subject: "anatomia",
      q: "¿En qué estructura del cráneo se aloja la hipófisis?",
      options: [
        "Silla turca del esfenoides",
        "Lámina cribosa del etmoides",
        "Fosa yugular del occipital",
        "Conducto auditivo interno",
      ],
      answer: 0,
      explanation:
        "La hipófisis ocupa la silla turca, cubierta por el diafragma de la silla y conectada al hipotálamo por el tallo. La lámina cribosa da paso a los filamentos olfatorios.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      id: "end-q2",
      subject: "anatomia",
      q: "¿Dónde se localizan habitualmente las glándulas paratiroides?",
      options: [
        "Dentro del istmo tiroideo",
        "En la cara posterior de los lóbulos tiroideos",
        "Entre los músculos infrahioideos, delante de la tráquea",
        "En el mediastino posterior, junto al esófago",
      ],
      answer: 1,
      explanation:
        "Suelen ser cuatro glándulas pequeñas en la cara posterior de los lóbulos tiroideos; por eso la cirugía tiroidea las puede lesionar y causar hipocalcemia.",
      source: "Moore 9e, cap. 9 (p. 1578)",
    },
    {
      id: "end-q3",
      subject: "histologia",
      q: "¿Qué células tiroideas secretan calcitonina?",
      options: [
        "Las células foliculares",
        "Las células acidófilas",
        "Las células parafoliculares o C",
        "Las células cromafines",
      ],
      answer: 2,
      explanation:
        "Las células C, situadas entre los folículos, producen calcitonina, que disminuye el calcio sérico. Las células foliculares producen T3 y T4.",
      source: "Ross 8e, cap. 21 (p. 801)",
    },
    {
      id: "end-q4",
      subject: "fisiologia",
      q: "¿Cuál es un efecto característico de la insulina?",
      options: [
        "Aumentar la glucogenólisis hepática",
        "Estimular la lipólisis en el tejido adiposo",
        "Favorecer la captación de glucosa en músculo y tejido adiposo",
        "Elevar la glucosa plasmática en ayuno",
      ],
      answer: 2,
      explanation:
        "La insulina moviliza GLUT4 y promueve glucogénesis y lipogénesis, con lo que baja la glucosa. El glucagón hace lo contrario: glucogenólisis y gluconeogénesis.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      id: "end-q5",
      subject: "fisiologia",
      q: "¿Cómo eleva la hormona paratiroidea el calcio sérico?",
      options: [
        "Aumentando la resorción ósea y la reabsorción renal de calcio",
        "Inhibiendo la activación de la vitamina D",
        "Estimulando la secreción de calcitonina",
        "Aumentando la excreción renal de calcio",
      ],
      answer: 0,
      explanation:
        "La PTH moviliza calcio del hueso, lo reabsorbe en el riñón y activa la vitamina D para absorberlo en el intestino. La calcitonina hace lo opuesto.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      id: "end-q6",
      subject: "clinica",
      q: "¿Qué hallazgo esperas en la insuficiencia suprarrenal primaria?",
      options: [
        "Hipernatremia e hipopotasemia",
        "Hiperpigmentación, hiponatremia e hiperpotasemia",
        "Hipertensión y exceso de aldosterona",
        "Hiperglucemia con estrías purpúreas",
      ],
      answer: 1,
      explanation:
        "Sin cortisol ni aldosterona hay pérdida de sodio, retención de potasio e hipoglucemia; el exceso de ACTH hiperpigmenta la piel. La hipertensión con estrías sugiere Cushing.",
      source: "Guyton 12e, unidad XIV",
    },
  ],
  flashcards: [
    {
      id: "end-f1",
      subject: "anatomia",
      front: "¿Qué arterias irrigan la hipófisis?",
      back: "Las hipofisarias superiores e inferiores, ramas de la carótida interna.",
      source: "Nielsen, cap. 15 (p. 256)",
    },
    {
      id: "end-f2",
      subject: "histologia",
      front: "Zonas de la corteza suprarrenal y su hormona principal",
      back: "Glomerulosa: aldosterona; fasciculada: cortisol; reticular: andrógenos.",
      source: "Ross 8e, cap. 21 (p. 801)",
    },
    {
      id: "end-f3",
      subject: "histologia",
      front: "Células de los islotes de Langerhans y sus hormonas",
      back: "β insulina, α glucagón, δ somatostatina y PP polipéptido pancreático.",
      source: "Ross 8e, cap. 21 (p. 801)",
    },
    {
      id: "end-f4",
      subject: "fisiologia",
      front: "Hormonas de la adenohipófisis",
      back: "GH, TSH, ACTH, FSH, LH y prolactina.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      id: "end-f5",
      subject: "fisiologia",
      front:
        "¿Dónde se producen y desde dónde se liberan la ADH y la oxitocina?",
      back: "Se producen en el hipotálamo (núcleos supraóptico y paraventricular) y se liberan desde la neurohipófisis.",
      source: "Guyton 12e, unidad XIV",
    },
    {
      id: "end-f6",
      subject: "clinica",
      front: "¿Qué anticuerpos causan la enfermedad de Graves?",
      back: "Anticuerpos estimulantes contra el receptor de TSH, que mantienen el hipertiroidismo.",
      source: "Guyton 12e, unidad XIV",
    },
  ],
}, endocrinoExtra);
