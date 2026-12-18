import type { Progress } from "../types";

export const STORAGE_KEY = "soma.v1";

export function defaultProgress(): Progress {
  return {
    xp: 0,
    streak: 0,
    bestStreak: 0,
    lastStudyDay: "",
    studyDays: [],
    dailyAnswers: {},
    answers: {},
    srs: {},
    exams: [],
    visitedSystems: [],
    dailyGoal: 20,
    updatedAt: new Date().toISOString(),
  };
}

/** Toma cualquier objeto (de localStorage o de un JSON importado) y lo vuelve un Progress válido. */
export function normalizeProgress(input: unknown): Progress {
  const base = defaultProgress();
  if (!input || typeof input !== "object") return base;
  const p = input as Partial<Progress>;

  return {
    xp: typeof p.xp === "number" && p.xp >= 0 ? Math.round(p.xp) : 0,
    streak:
      typeof p.streak === "number" && p.streak >= 0 ? Math.round(p.streak) : 0,
    bestStreak:
      typeof p.bestStreak === "number" && p.bestStreak >= 0
        ? Math.round(p.bestStreak)
        : 0,
    lastStudyDay: typeof p.lastStudyDay === "string" ? p.lastStudyDay : "",
    studyDays: Array.isArray(p.studyDays)
      ? p.studyDays.filter((d) => typeof d === "string")
      : [],
    dailyAnswers:
      p.dailyAnswers &&
      typeof p.dailyAnswers === "object" &&
      !Array.isArray(p.dailyAnswers)
        ? (p.dailyAnswers as Record<string, number>)
        : {},
    answers:
      p.answers && typeof p.answers === "object" && !Array.isArray(p.answers)
        ? (p.answers as Progress["answers"])
        : {},
    srs:
      p.srs && typeof p.srs === "object" && !Array.isArray(p.srs)
        ? (p.srs as Progress["srs"])
        : {},
    exams: Array.isArray(p.exams) ? p.exams : [],
    visitedSystems: Array.isArray(p.visitedSystems)
      ? p.visitedSystems.filter((d) => typeof d === "string")
      : [],
    dailyGoal:
      typeof p.dailyGoal === "number" && p.dailyGoal >= 5
        ? Math.round(p.dailyGoal)
        : base.dailyGoal,
    updatedAt: typeof p.updatedAt === "string" ? p.updatedAt : base.updatedAt,
  };
}

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    return normalizeProgress(JSON.parse(raw));
  } catch {
    return defaultProgress();
  }
}

export function saveProgress(p: Progress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    // almacenamiento bloqueado o lleno: la app sigue funcionando en memoria
  }
}

export function clearProgress(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // sin almacenamiento disponible
  }
}
