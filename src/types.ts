// SOMA · tipos de contenido y progreso

export type Subject = "anatomia" | "histologia" | "fisiologia" | "clinica";

export interface SubjectMeta {
  id: Subject;
  name: string;
  short: string;
  color: string; // hex
  soft: string; // rgba suave
}

export const SUBJECTS: SubjectMeta[] = [
  {
    id: "anatomia",
    name: "Anatomía",
    short: "Anatomía",
    color: "var(--subj-anatomia)",
    soft: "color-mix(in srgb, var(--subj-anatomia) 13%, transparent)",
  },
  {
    id: "histologia",
    name: "Histología",
    short: "Histología",
    color: "var(--subj-histologia)",
    soft: "color-mix(in srgb, var(--subj-histologia) 13%, transparent)",
  },
  {
    id: "fisiologia",
    name: "Fisiología",
    short: "Fisiología",
    color: "var(--subj-fisiologia)",
    soft: "color-mix(in srgb, var(--subj-fisiologia) 13%, transparent)",
  },
  {
    id: "clinica",
    name: "Clínica",
    short: "Clínica",
    color: "var(--subj-clinica)",
    soft: "color-mix(in srgb, var(--subj-clinica) 13%, transparent)",
  },
];

export const SUBJECT_MAP: Record<Subject, SubjectMeta> = Object.fromEntries(
  SUBJECTS.map((s) => [s.id, s]),
) as Record<Subject, SubjectMeta>;

/** Concepto clave de un sistema, visto desde una materia. */
export interface Concept {
  term: string;
  /** 1–2 frases: lo esencial para entender. */
  essential: string;
  /** Frase o dos de profundidad (mecanismo, dato, regla mnemónica). */
  detail?: string;
  /** "Ross 8e, cap. 13 (p. 449)" */
  source?: string;
  /** Por qué importa / a qué se conecta (nivel ejemplo). */
  why?: string;
  /** Cómo ocurre paso a paso (mecanismo). */
  how?: string;
  /** Error típico o trampa de examen. */
  trap?: string;
}

export interface QuestionImage {
  src: string;
  alt?: string;
}

export type QuestionLevel = "repaso" | "examen" | "clinico";

/** Pregunta de opción múltiple. */
export interface Question {
  id: string;
  subject: Subject;
  q: string;
  /** exactamente 4 opciones. */
  options: [string, string, string, string];
  /** índice (0–3) de la opción correcta. */
  answer: number;
  explanation: string;
  source?: string;
  /** Dificultad / uso recomendado. */
  level?: QuestionLevel;
  /** Imágenes de referencia (micrografía, esquema, macroscopía). */
  images?: QuestionImage[];
  /** Explicación en capas (estilo curso de histología). */
  simple?: string;
  why?: string;
  trap?: string;
  /** Funcionamiento completo con tecnicismos (bloque v0.4). */
  mechanism?: string;
  /** Por qué no son correctas las demás opciones (bloque v0.4). */
  whyNot?: string;
  /** Interconexión con otros temas (si no, se deriva de la unidad). */
  connects?: string;
  /** Clave visual / de microscopio (si no, se deriva del atlas de la unidad). */
  visual?: string;
  /** Frase clave para recordar (bloque v0.4). */
  keyPoint?: string;
  /** Correlación clínica breve (si no, se deriva de unidad/sistema). */
  clinical?: string;
  /** Unidad del curso de histología a la que pertenece (si aplica). */
  unitId?: string;
}

/** Tarjeta de repaso espaciado. */
export interface Flashcard {
  id: string;
  subject: Subject;
  front: string;
  back: string;
  source?: string;
  detail?: string;
  image?: string;
  imageAlt?: string;
  unitId?: string;
}

/** Lámina de atlas (micrografía, macroscopía o esquema). */
export interface AtlasPlate {
  id: string;
  systemId: string;
  unitId?: string;
  title: string;
  image: string;
  imageAlt?: string;
  kind: "micrografia" | "macroscopia" | "esquema";
  stain?: string;
  /** Qué mirar / cómo identificarlo. */
  identify?: string;
  /** Función o significado de la estructura. */
  fn?: string;
  /** Pie de figura o caption. */
  caption?: string;
  source: string;
}

/** Guía de estudio de un sistema (estilo ejemplo: qué / por qué / cómo / trampas). */
export interface SystemGuide {
  title?: string;
  what: string;
  why: string;
  how: string;
  traps: string;
  keyRule?: string;
  clinical?: string;
}

export interface Mnemonic {
  title: string;
  code: string;
  detail: string;
  unitId?: string;
}

/** Módulo de un sistema / tema del cuerpo. */
export interface SystemModule {
  id: string;
  name: string;
  short: string;
  emoji: string;
  tagline: string;
  anatomia: Concept[];
  histologia: Concept[];
  fisiologia: Concept[];
  /** Perlas clínicas cortas y verificables. */
  clinical: string[];
  questions: Question[];
  flashcards: Flashcard[];
  /** Guía de estudio nivel examen (opcional, la escriben los extras). */
  guide?: SystemGuide;
  /** Fisiología integradora estilo Guyton (párrafos). */
  physiology?: string;
  /** Mnemotecnias propias del sistema. */
  mnemonics?: Mnemonic[];
}

/** Unidad del curso de Biología Celular y Tisular (importada y ampliada). */
export interface UnitModule {
  id: string;
  n: number;
  legacyId: string;
  title: string;
  short: string;
  systemId: string;
  emoji: string;
  knowledge: SystemGuide;
  simple?: string;
  physiology?: string;
  questions: Question[];
  flashcards: Flashcard[];
  atlas: AtlasPlate[];
  open: { q: string; modelAnswer: string; images?: QuestionImage[] }[];
  /** Conexiones de esta unidad con otras (["neurona-sinapsis", "Potencial Neural"]). */
  corr?: { unitId: string; label: string }[];
}

export interface StudyLevel {
  name: string;
  why: string;
  units: string[];
}

export interface CorrelationStep {
  unitId: string;
  name: string;
  desc: string;
}

export interface CorrelationChain {
  title: string;
  subtitle: string;
  steps: CorrelationStep[];
}

export interface CompareTable {
  id: string;
  label: string;
  headers: string[];
  rows: string[][];
}

/** Paso de razonamiento de un caso clínico integrador. */
export interface ClinicalCaseStep {
  /** Pregunta de razonamiento clínico. */
  q: string;
  options: [string, string, string, string];
  /** Índice (0–3) de la opción correcta. */
  answer: number;
  /** Por qué esa es la respuesta y por qué no las otras. */
  why: string;
}

/** Caso clínico integrador de un sistema (O-001). */
export interface ClinicalCase {
  id: string;
  systemId: string;
  title: string;
  /** Viñeta: paciente, motivo de consulta y evolución. */
  vignette: string;
  /** Signos vitales y datos clave ("PA 148/92 · FC 96 · …"). */
  vitals?: string;
  /** Hallazgos de exploración y estudios. */
  findings: string[];
  /** 2–3 pasos de razonamiento con retroalimentación. */
  steps: ClinicalCaseStep[];
  /** Desenlace: diagnóstico, fisiopatología y manejo general. */
  closure: string;
  /** Perla final para llevarse. */
  takeaway: string;
  source: string;
}

/** Libro fuente (TOC real extraído de los PDFs de C:\OPENCODE\libros). */
export interface BookChapter {
  n: string;
  title: string;
  page?: number;
}

export interface Book {
  id: string;
  short: string;
  title: string;
  author: string;
  edition: string;
  role: string;
  chapters: BookChapter[];
  chaptersLabel: string;
}

/** Progreso persistido en localStorage (`soma.v1`). */
export interface AnswerStat {
  attempts: number;
  correct: number;
}

export interface SrsCard {
  ease: number; // factor de facilidad (SM-2 simplificado)
  interval: number; // días
  reps: number;
  lapses: number;
  /** fecha ISO (YYYY-MM-DD) en la que toca repasar; "" = nueva. */
  due: string;
}

export interface ExamAttempt {
  date: string; // ISO datetime
  score: number;
  total: number;
  seconds: number;
  wrongSystems: string[];
}

export interface Progress {
  xp: number;
  streak: number;
  bestStreak: number;
  lastStudyDay: string; // YYYY-MM-DD
  studyDays: string[];
  dailyAnswers: Record<string, number>; // YYYY-MM-DD → preguntas respondidas
  answers: Record<string, AnswerStat>; // por id de pregunta
  srs: Record<string, SrsCard>; // por id de tarjeta
  exams: ExamAttempt[];
  visitedSystems: string[];
  dailyGoal: number; // preguntas por día
  updatedAt: string;
}

export interface SessionItem {
  questionId: string;
  correct: boolean;
}

export type ViewId =
  | "inicio"
  | "sistemas"
  | "sistema"
  | "unidades"
  | "unidad"
  | "atlas"
  | "practicar"
  | "simulacro"
  | "identificacion"
  | "quiz"
  | "repaso"
  | "progreso"
  | "biblioteca";
