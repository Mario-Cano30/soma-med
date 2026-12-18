import { ALL_QUESTIONS, SYSTEM_MAP } from "../data";
import { findUnit } from "../data/unidades";
import type { Question } from "../types";

export interface QuizItem {
  q: Question;
  options: string[];
  answer: number;
}

export interface QuizSessionData {
  mode: "sistema" | "unidad" | "mixto" | "examen";
  systemId?: string;
  unitId?: string;
  items: QuizItem[];
  /** Tamaño total del banco del que se muestreó la sesión. */
  poolSize: number;
}

export function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Baraja las 4 opciones de una pregunta para que la correcta no quede fija. */
export function prepareItem(q: Question): QuizItem {
  const order = shuffle([0, 1, 2, 3]);
  return {
    q,
    options: order.map((i) => q.options[i]),
    answer: order.indexOf(q.answer),
  };
}

const SYSTEM_QUIZ_SIZE = 20;
const MIXED_QUIZ_SIZE = 10;

/**
 * Arma una sesión de quiz según el objetivo de la ruta:
 *  - `u-<unidad>` → todas las preguntas de esa unidad de histología
 *  - `<sistema>` → muestra de hasta 20 preguntas al azar del sistema
 *  - `examen`   → 20 preguntas al azar de todo SOMA (modo examen clásico)
 *  - `mixto`    → 10 preguntas al azar de todo SOMA
 */
export function buildQuiz(target: string): QuizSessionData {
  if (target.startsWith("u-")) {
    const unit = findUnit(target.slice(2));
    if (unit && unit.questions.length > 0) {
      return {
        mode: "unidad",
        unitId: unit.id,
        systemId: unit.systemId,
        items: shuffle(unit.questions).map(prepareItem),
        poolSize: unit.questions.length,
      };
    }
  }
  const sys = SYSTEM_MAP[target];
  if (sys && sys.questions.length > 0) {
    const pool = shuffle(sys.questions);
    return {
      mode: "sistema",
      systemId: sys.id,
      items: pool
        .slice(0, Math.min(SYSTEM_QUIZ_SIZE, pool.length))
        .map(prepareItem),
      poolSize: sys.questions.length,
    };
  }
  if (target === "examen") {
    const pool = shuffle(ALL_QUESTIONS);
    return {
      mode: "examen",
      items: pool.slice(0, Math.min(20, pool.length)).map(prepareItem),
      poolSize: ALL_QUESTIONS.length,
    };
  }
  const pool = shuffle(ALL_QUESTIONS);
  return {
    mode: "mixto",
    items: pool
      .slice(0, Math.min(MIXED_QUIZ_SIZE, pool.length))
      .map(prepareItem),
    poolSize: ALL_QUESTIONS.length,
  };
}
