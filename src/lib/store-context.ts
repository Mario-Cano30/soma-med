import { createContext, useContext } from "react";
import type { ExamAttempt, Progress, Question } from "../types";
import type { Grade } from "./srs";

export interface StoreValue {
  progress: Progress;
  /** Registra una respuesta de opción múltiple (actualiza XP, racha y estadísticas). */
  recordAnswer: (q: Question, correct: boolean) => void;
  /** Registra un examen terminado. */
  recordExam: (attempt: ExamAttempt) => void;
  /** Califica una tarjeta de repaso espaciado. */
  gradeCard: (cardId: string, quality: Grade) => void;
  setDailyGoal: (n: number) => void;
  visitSystem: (id: string) => void;
  resetAll: () => void;
  importData: (json: string) => boolean;
  exportData: () => string;
}

export const StoreContext = createContext<StoreValue | null>(null);

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore debe usarse dentro de <StoreProvider>");
  return ctx;
}
