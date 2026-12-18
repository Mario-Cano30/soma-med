import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { ExamAttempt, Progress, Question } from "../types";
import { addDaysISO, todayISO } from "./dates";
import { scheduleCard } from "./srs";
import type { Grade } from "./srs";
import {
  clearProgress,
  defaultProgress,
  loadProgress,
  normalizeProgress,
  saveProgress,
} from "./storage";
import { StoreContext } from "./store-context";
import type { StoreValue } from "./store-context";

function touchStudyDay(p: Progress, today: string, answered: number): Progress {
  const studyDays = p.studyDays.includes(today)
    ? p.studyDays
    : [...p.studyDays, today];
  const dailyAnswers = {
    ...p.dailyAnswers,
    [today]: (p.dailyAnswers[today] ?? 0) + answered,
  };

  if (p.lastStudyDay === today) {
    return { ...p, studyDays, dailyAnswers };
  }

  const yesterday = addDaysISO(today, -1);
  const streak = p.lastStudyDay === yesterday ? p.streak + 1 : 1;

  return {
    ...p,
    studyDays,
    dailyAnswers,
    streak,
    bestStreak: Math.max(p.bestStreak, streak),
    lastStudyDay: today,
  };
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(() => loadProgress());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const value: StoreValue = {
    progress,

    recordAnswer(q: Question, correct: boolean) {
      const today = todayISO();
      setProgress((prev) => {
        const prevStat = prev.answers[q.id] ?? { attempts: 0, correct: 0 };
        const answers = {
          ...prev.answers,
          [q.id]: {
            attempts: prevStat.attempts + 1,
            correct: prevStat.correct + (correct ? 1 : 0),
          },
        };
        const withDay = touchStudyDay({ ...prev, answers }, today, 1);
        return {
          ...withDay,
          xp: withDay.xp + (correct ? 10 : 2),
          updatedAt: new Date().toISOString(),
        };
      });
    },

    recordExam(attempt: ExamAttempt) {
      setProgress((prev) => ({
        ...prev,
        exams: [attempt, ...prev.exams].slice(0, 40),
        xp: prev.xp + 20,
        updatedAt: new Date().toISOString(),
      }));
    },

    gradeCard(cardId: string, quality: Grade) {
      const today = todayISO();
      setProgress((prev) => {
        const card = scheduleCard(prev.srs[cardId], quality, today);
        const srs = { ...prev.srs, [cardId]: card };
        const withDay = touchStudyDay({ ...prev, srs }, today, 0);
        return {
          ...withDay,
          xp: withDay.xp + (quality >= 3 ? 4 : 1),
          updatedAt: new Date().toISOString(),
        };
      });
    },

    setDailyGoal(n: number) {
      setProgress((prev) => ({
        ...prev,
        dailyGoal: Math.min(100, Math.max(5, Math.round(n))),
      }));
    },

    visitSystem(id: string) {
      setProgress((prev) =>
        prev.visitedSystems.includes(id)
          ? prev
          : { ...prev, visitedSystems: [...prev.visitedSystems, id] },
      );
    },

    resetAll() {
      clearProgress();
      setProgress(defaultProgress());
    },

    importData(json: string): boolean {
      try {
        const parsed: unknown = JSON.parse(json);
        if (!parsed || typeof parsed !== "object" || !("xp" in parsed))
          return false;
        setProgress(normalizeProgress(parsed));
        return true;
      } catch {
        return false;
      }
    },

    exportData(): string {
      return JSON.stringify(progress, null, 2);
    },
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}
