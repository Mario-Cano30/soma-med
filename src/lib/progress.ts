import type {
  Flashcard,
  Progress,
  Question,
  Subject,
  SystemModule,
} from "../types";
import { SUBJECTS } from "../types";
import { addDaysISO, todayISO } from "./dates";
import { isDue } from "./srs";

/** Racha vigente: solo cuenta si estudiaste hoy o ayer. */
export function effectiveStreak(p: Progress): number {
  const today = todayISO();
  if (p.lastStudyDay === today || p.lastStudyDay === addDaysISO(today, -1))
    return p.streak;
  return 0;
}

export function answeredToday(p: Progress): number {
  return p.dailyAnswers[todayISO()] ?? 0;
}

export function levelInfo(xp: number): {
  level: number;
  into: number;
  per: number;
  pct: number;
} {
  const per = 200;
  const level = Math.floor(xp / per) + 1;
  const into = xp % per;
  return { level, into, per, pct: into / per };
}

export interface SubjectStat {
  subject: Subject;
  attempts: number;
  correct: number;
  pct: number; // 0–1 (0 si no hay intentos)
}

export function subjectStats(
  p: Progress,
  questions: Question[],
): SubjectStat[] {
  const acc: Record<string, { attempts: number; correct: number }> = {};
  for (const q of questions) {
    const stat = p.answers[q.id];
    if (!stat) continue;
    const row = acc[q.subject] ?? { attempts: 0, correct: 0 };
    row.attempts += stat.attempts;
    row.correct += stat.correct;
    acc[q.subject] = row;
  }
  return SUBJECTS.map((s) => {
    const row = acc[s.id] ?? { attempts: 0, correct: 0 };
    return {
      subject: s.id,
      attempts: row.attempts,
      correct: row.correct,
      pct: row.attempts > 0 ? row.correct / row.attempts : 0,
    };
  });
}

export function globalStats(
  p: Progress,
  questions: Question[],
): { attempts: number; correct: number; pct: number } {
  let attempts = 0;
  let correct = 0;
  for (const q of questions) {
    const stat = p.answers[q.id];
    if (!stat) continue;
    attempts += stat.attempts;
    correct += stat.correct;
  }
  return { attempts, correct, pct: attempts > 0 ? correct / attempts : 0 };
}

export interface SystemStats {
  totalQuestions: number;
  attempted: number; // preguntas con al menos un intento
  mastered: number; // preguntas con al menos una respuesta correcta
  attempts: number;
  correct: number;
  accuracy: number; // 0–1
  mastery: number; // 0–1 (mastered / total)
  dueCards: number;
  newCards: number;
}

export function systemStats(p: Progress, sys: SystemModule): SystemStats {
  const today = todayISO();
  let attempted = 0;
  let mastered = 0;
  let attempts = 0;
  let correct = 0;

  for (const q of sys.questions) {
    const stat = p.answers[q.id];
    if (!stat) continue;
    if (stat.attempts > 0) attempted += 1;
    if (stat.correct > 0) mastered += 1;
    attempts += stat.attempts;
    correct += stat.correct;
  }

  let dueCards = 0;
  let newCards = 0;
  for (const c of sys.flashcards) {
    const card = p.srs[c.id];
    if (!card) newCards += 1;
    else if (isDue(card, today)) dueCards += 1;
  }

  const totalQuestions = sys.questions.length;
  return {
    totalQuestions,
    attempted,
    mastered,
    attempts,
    correct,
    accuracy: attempts > 0 ? correct / attempts : 0,
    mastery: totalQuestions > 0 ? mastered / totalQuestions : 0,
    dueCards,
    newCards,
  };
}

export function dueCount(p: Progress, cards: Flashcard[]): number {
  const today = todayISO();
  let n = 0;
  for (const c of cards) {
    if (isDue(p.srs[c.id], today)) n += 1;
  }
  return n;
}

export function freshCount(p: Progress, cards: Flashcard[]): number {
  let n = 0;
  for (const c of cards) {
    if (!p.srs[c.id]) n += 1;
  }
  return n;
}

export function overallMastery(p: Progress, systems: SystemModule[]): number {
  let total = 0;
  let mastered = 0;
  for (const sys of systems) {
    const st = systemStats(p, sys);
    total += st.totalQuestions;
    mastered += st.mastered;
  }
  return total > 0 ? mastered / total : 0;
}
