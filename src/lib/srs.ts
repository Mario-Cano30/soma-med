import type { SrsCard } from "../types";
import { addDaysISO } from "./dates";

/** Calificación al repasar una tarjeta. */
export type Grade = 1 | 3 | 4 | 5; // Otra vez · Difícil · Bien · Fácil

export const GRADES: {
  grade: Grade;
  label: string;
  hint: string;
  tone: string;
}[] = [
  { grade: 1, label: "Otra vez", hint: "No la sabía", tone: "rose" },
  { grade: 3, label: "Difícil", hint: "Me costó", tone: "amber" },
  { grade: 4, label: "Bien", hint: "La sabía", tone: "teal" },
  { grade: 5, label: "Fácil", hint: "Al instante", tone: "emerald" },
];

export function newSrsCard(): SrsCard {
  return { ease: 2.5, interval: 0, reps: 0, lapses: 0, due: "" };
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

/** SM-2 simplificado: calcula la próxima revisión de una tarjeta. */
export function scheduleCard(
  prev: SrsCard | undefined,
  quality: Grade,
  today: string,
): SrsCard {
  const base = prev ?? newSrsCard();
  let ease = base.ease;
  let reps = base.reps;
  let interval = base.interval;
  let lapses = base.lapses;

  if (quality < 3) {
    reps = 0;
    interval = 0;
    lapses += 1;
    ease = clamp(ease - 0.2, 1.3, 2.8);
  } else {
    reps += 1;
    if (reps === 1) interval = 1;
    else if (reps === 2) interval = 6;
    else interval = Math.max(1, Math.round(Math.max(1, base.interval) * ease));

    ease = clamp(
      ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)),
      1.3,
      2.8,
    );

    if (quality === 3) interval = Math.max(1, Math.round(interval * 0.7));
    if (quality === 5) interval = Math.max(1, Math.round(interval * 1.25));
    interval = Math.min(interval, 365);
  }

  return {
    ease,
    interval,
    reps,
    lapses,
    due: addDaysISO(today, interval),
  };
}

export function isDue(card: SrsCard | undefined, today: string): boolean {
  return !!card && card.due !== "" && card.due <= today;
}

/** Texto corto del próximo intervalo: "Hoy", "Mañana", "En 6 días"… */
export function intervalLabel(days: number): string {
  if (days <= 0) return "Hoy";
  if (days === 1) return "Mañana";
  return `En ${days} días`;
}

/** Intervalo que resultaría si se califica con `quality` (para la vista previa del botón). */
export function previewInterval(
  prev: SrsCard | undefined,
  quality: Grade,
  today: string,
): string {
  const next = scheduleCard(prev, quality, today);
  if (quality === 1) return "Hoy";
  return intervalLabel(next.interval);
}
