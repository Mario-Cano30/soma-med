import { useRef, useState } from "react";
import type { ChangeEvent } from "react";
import {
  ChartColumn,
  ChevronRight,
  Clock,
  Download,
  FileDown,
  Flame,
  Sparkles,
  Target,
  Trash2,
  Trophy,
  Upload,
} from "lucide-react";
import {
  ALL_FLASHCARDS,
  ALL_QUESTIONS,
  FLASHCARD_SYSTEM,
  SYSTEM_MAP,
  SYSTEMS,
  accentOf,
} from "../data";
import {
  addDaysISO,
  formatDateShort,
  todayISO,
  weekdayInitial,
} from "../lib/dates";
import { formatSeconds } from "../lib/format";
import {
  answeredToday,
  effectiveStreak,
  globalStats,
  levelInfo,
  subjectStats,
  systemStats,
} from "../lib/progress";
import { useStore } from "../lib/store-context";
import { SUBJECT_MAP } from "../types";
import { ProgressBar } from "../components/ProgressBar";
import { Ring } from "../components/Ring";
import { SystemGlyph } from "../components/SystemGlyph";

export function ProgressView() {
  const { progress, setDailyGoal, resetAll, importData, exportData } =
    useStore();
  const [msg, setMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const today = todayISO();
  const g = globalStats(progress, ALL_QUESTIONS);
  const lvl = levelInfo(progress.xp);
  const streak = effectiveStreak(progress);
  const todayAnswered = answeredToday(progress);
  const goal = progress.dailyGoal;
  const goalPct = goal > 0 ? Math.min(1, todayAnswered / goal) : 0;
  const subjRows = subjectStats(progress, ALL_QUESTIONS);

  const days = Array.from({ length: 14 }, (_, i) => addDaysISO(today, i - 13));
  const counts = days.map((d) => progress.dailyAnswers[d] ?? 0);
  const maxCount = Math.max(1, ...counts);

  function handleExport() {
    try {
      const blob = new Blob([exportData()], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `soma-progreso-${today}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setMsg("Progreso exportado como JSON.");
    } catch {
      setMsg("No se pudo exportar en este navegador.");
    }
  }

  async function handleImport(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const ok = importData(text);
      setMsg(
        ok
          ? "Progreso importado correctamente."
          : "El archivo no es un respaldo válido de SOMA.",
      );
    } catch {
      setMsg("No se pudo leer el archivo.");
    }
    e.target.value = "";
  }

  function handleAnki() {
    try {
      const clean = (s: string) =>
        s.replace(/\t/g, " ").replace(/\r?\n/g, "<br>");
      const lines = [
        "#separator:tab",
        "#html:true",
        "#deck name:SOMA",
        "#columns:Frente\tReverso\tEtiquetas",
      ];
      for (const f of ALL_FLASHCARDS) {
        const sys = SYSTEM_MAP[FLASHCARD_SYSTEM[f.id] ?? ""];
        const back = f.detail
          ? `${clean(f.back)}<br><br>${clean(f.detail)}`
          : clean(f.back);
        const tags = ["soma", sys?.id ?? "general", f.subject].join(" ");
        lines.push([clean(f.front), back, tags].join("\t"));
      }
      const blob = new Blob([lines.join("\n")], {
        type: "text/plain;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "soma-tarjetas-anki.txt";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setMsg(
        `${ALL_FLASHCARDS.length} tarjetas listas para Anki (Archivo → Importar).`,
      );
    } catch {
      setMsg("No se pudo generar el archivo de Anki.");
    }
  }

  return (
    <div className="space-y-8">
      <header>
        <p className="kicker">Tú, en números</p>
        <h1 className="mt-1.5 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Tu progreso
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink2">
          Todo lo que estudias se guarda en este navegador (sin cuentas ni
          servidores). Exporta un respaldo si quieres llevarlo a otro
          dispositivo.
        </p>
      </header>

      {/* Tarjetas resumen */}
      <section
        className="grid grid-cols-2 gap-3 lg:grid-cols-4"
        aria-label="Resumen"
      >
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <span className="label-xs">Nivel</span>
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-accentsoft text-accent">
              <Sparkles size={15} />
            </span>
          </div>
          <p className="num mt-2 font-display text-3xl font-semibold text-ink">
            Nv. {lvl.level}
          </p>
          <p className="num mt-0.5 text-xs text-ink3">
            {progress.xp} XP en total
          </p>
          <ProgressBar
            value={lvl.pct}
            color="var(--accent)"
            height="h-1.5"
            className="mt-2.5"
            label="Nivel"
          />
        </div>

        <div className="card p-4">
          <div className="flex items-center justify-between">
            <span className="label-xs">Racha</span>
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-warnsoft text-warn">
              <Flame size={15} />
            </span>
          </div>
          <p className="num mt-2 font-display text-3xl font-semibold text-ink">
            {streak}{" "}
            <span className="font-sans text-base font-medium text-ink3">
              {streak === 1 ? "día" : "días"}
            </span>
          </p>
          <p className="num mt-0.5 text-xs text-ink3">
            Mejor racha: {progress.bestStreak} · {progress.studyDays.length}{" "}
            {progress.studyDays.length === 1
              ? "día estudiado"
              : "días estudiados"}
          </p>
        </div>

        <div className="card p-4">
          <div className="flex items-center justify-between">
            <span className="label-xs">Precisión</span>
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-accentsoft text-accent">
              <Target size={15} />
            </span>
          </div>
          <p className="num mt-2 font-display text-3xl font-semibold text-ink">
            {g.attempts > 0 ? `${Math.round(g.pct * 100)}%` : "—"}
          </p>
          <p className="num mt-0.5 text-xs text-ink3">
            {g.correct} correctas · {g.attempts} intentos
          </p>
        </div>

        <div className="card p-4">
          <div className="flex items-center justify-between">
            <span className="label-xs">Exámenes</span>
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-warnsoft text-warn">
              <Trophy size={15} />
            </span>
          </div>
          <p className="num mt-2 font-display text-3xl font-semibold text-ink">
            {progress.exams.length}
          </p>
          <p className="num mt-0.5 text-xs text-ink3">
            {progress.exams.length > 0
              ? `Mejor: ${Math.max(...progress.exams.map((e) => Math.round((e.score / Math.max(1, e.total)) * 100)))}%`
              : "Aún sin exámenes"}
          </p>
        </div>
      </section>

      {/* Meta diaria */}
      <section className="card flex flex-wrap items-center gap-5 p-5 sm:p-6">
        <Ring
          value={goalPct}
          size={92}
          stroke={8}
          ariaLabel={`Meta diaria: ${todayAnswered} de ${goal}`}
        >
          <div className="text-center">
            <p className="num text-xl font-bold text-ink">{todayAnswered}</p>
            <p className="num text-[10px] text-ink3">de {goal}</p>
          </div>
        </Ring>
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-semibold text-ink">
            Meta diaria de preguntas
          </h2>
          <p className="mt-1 text-sm text-ink2">
            {todayAnswered >= goal
              ? "¡Meta de hoy cumplida! Cada pregunta extra sigue sumando."
              : `Te faltan ${goal - todayAnswered} preguntas para cumplir la meta de hoy.`}
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDailyGoal(goal - 5)}
              aria-label="Bajar la meta diaria"
              className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-surface2 text-lg font-bold text-ink transition hover:border-linestrong hover:bg-surface active:scale-95"
            >
              −
            </button>
            <span className="num w-12 text-center text-sm font-semibold text-ink">
              {goal}
            </span>
            <button
              type="button"
              onClick={() => setDailyGoal(goal + 5)}
              aria-label="Subir la meta diaria"
              className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-surface2 text-lg font-bold text-ink transition hover:border-linestrong hover:bg-surface active:scale-95"
            >
              +
            </button>
            <span className="ml-1 text-xs text-ink3">
              preguntas al día (5–100)
            </span>
          </div>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Por materia */}
        <section className="card p-5 sm:p-6">
          <h2 className="label-xs">Precisión por materia</h2>
          <div className="mt-4 space-y-4">
            {subjRows.map((row) => {
              const meta = SUBJECT_MAP[row.subject];
              return (
                <div key={row.subject}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="inline-flex items-center gap-2 font-semibold text-ink">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: meta.color }}
                      />
                      {meta.name}
                    </span>
                    <span className="num text-xs text-ink3">
                      {row.attempts > 0
                        ? `${Math.round(row.pct * 100)}% · ${row.correct}/${row.attempts}`
                        : "Sin intentos"}
                    </span>
                  </div>
                  <ProgressBar
                    value={row.pct}
                    color={meta.color}
                    height="h-2"
                    className="mt-2"
                    label={`Precisión en ${meta.name}`}
                  />
                </div>
              );
            })}
          </div>
        </section>

        {/* Últimos 14 días */}
        <section className="card p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="label-xs">Últimos 14 días</h2>
            <ChartColumn size={16} className="text-ink3" />
          </div>
          <div
            className="mt-4 flex h-36 items-end gap-1.5"
            role="img"
            aria-label="Preguntas respondidas por día en las últimas dos semanas"
          >
            {days.map((d, i) => {
              const c = counts[i];
              const isToday = d === today;
              const h =
                c > 0 ? Math.max(8, Math.round((c / maxCount) * 100)) : 3;
              return (
                <div
                  key={d}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-1"
                  title={`${d}: ${c} preguntas`}
                >
                  <span className="num text-[10px] font-semibold text-ink2">
                    {c > 0 ? c : ""}
                  </span>
                  <div className="flex h-full w-full items-end">
                    <div
                      className="w-full rounded-t-md transition-all"
                      style={{
                        height: `${h}%`,
                        backgroundColor:
                          c > 0
                            ? isToday
                              ? "var(--accent)"
                              : "color-mix(in srgb, var(--accent) 45%, transparent)"
                            : "var(--line)",
                      }}
                    />
                  </div>
                  <span
                    className={`text-[10px] ${
                      isToday ? "font-bold text-accent" : "text-ink3"
                    }`}
                  >
                    {weekdayInitial(d)}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="num mt-3 text-xs text-ink3">
            Hoy: {todayAnswered} preguntas · mejor día: {Math.max(0, ...counts)}{" "}
            en dos semanas
          </p>
        </section>
      </div>

      {/* Dominio por sistema */}
      <section className="card p-5 sm:p-6">
        <h2 className="label-xs">Dominio por sistema</h2>
        <p className="mt-1 text-xs text-ink3">
          Porcentaje de preguntas del sistema que ya respondiste bien al menos
          una vez.
        </p>
        <div className="mt-4 grid gap-2 md:grid-cols-2">
          {SYSTEMS.map((s) => {
            const st = systemStats(progress, s);
            const accent = accentOf(s.id);
            return (
              <a
                key={s.id}
                href={`#/sistema/${s.id}`}
                className="group flex items-center gap-3 rounded-xl border border-line bg-surface2 px-3 py-2.5 transition hover:border-linestrong hover:bg-surface"
              >
                <SystemGlyph emoji={s.emoji} accent={accent} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-semibold text-ink">
                      {s.short}
                    </span>
                    <span className="num text-xs font-semibold text-ink2">
                      {Math.round(st.mastery * 100)}%
                    </span>
                  </div>
                  <ProgressBar
                    value={st.mastery}
                    color={accent}
                    height="h-1.5"
                    className="mt-1.5"
                    label={`Dominio de ${s.name}`}
                  />
                </div>
                <ChevronRight
                  size={16}
                  className="shrink-0 text-ink3 transition group-hover:translate-x-0.5 group-hover:text-ink"
                />
              </a>
            );
          })}
        </div>
      </section>

      {/* Historial de exámenes */}
      <section className="card p-5 sm:p-6">
        <h2 className="label-xs">Historial de exámenes</h2>
        {progress.exams.length === 0 ? (
          <p className="mt-3 text-sm text-ink3">
            Todavía no hay exámenes. Configura un{" "}
            <a
              href="#/simulacro"
              className="font-semibold text-accent hover:underline"
            >
              simulacro cronometrado
            </a>{" "}
            o un examen mixto desde Practicar para medirte con todo el cuerpo
            humano.
          </p>
        ) : (
          <ul className="mt-3 space-y-2">
            {progress.exams.slice(0, 8).map((e, i) => {
              const pct =
                e.total > 0 ? Math.round((e.score / e.total) * 100) : 0;
              const color =
                pct >= 75
                  ? "text-good"
                  : pct >= 50
                    ? "text-accent"
                    : "text-bad";
              return (
                <li
                  key={`${e.date}-${i}`}
                  className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl border border-line bg-surface2 px-3.5 py-2.5 text-sm"
                >
                  <Trophy size={15} className="text-ink3" />
                  <span className="text-ink2">
                    {new Date(e.date).toLocaleDateString("es-MX", {
                      day: "numeric",
                      month: "short",
                    })}
                  </span>
                  <span className="num font-semibold text-ink">
                    {e.score}/{e.total} <span className={color}>({pct}%)</span>
                  </span>
                  <span className="num inline-flex items-center gap-1 text-xs text-ink3">
                    <Clock size={12} /> {formatSeconds(e.seconds)}
                  </span>
                  {e.wrongSystems.length > 0 && (
                    <span className="ml-auto text-xs text-ink3">
                      A reforzar: {e.wrongSystems.length}{" "}
                      {e.wrongSystems.length === 1 ? "sistema" : "sistemas"}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Datos y respaldo */}
      <section className="card p-5 sm:p-6">
        <h2 className="label-xs">Tus datos</h2>
        <p className="mt-1 text-xs leading-relaxed text-ink3">
          El progreso vive en el almacenamiento local de este navegador (clave{" "}
          <code className="rounded bg-surface2 px-1.5 py-0.5 text-[11px] text-ink2">
            soma.v1
          </code>
          ). Exporta un JSON para respaldarlo o pasarlo a otra computadora.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExport}
            className="btn btn-outline"
          >
            <Download size={15} /> Exportar JSON
          </button>
          <button
            type="button"
            onClick={handleAnki}
            className="btn btn-outline"
          >
            <FileDown size={15} /> Anki (.txt)
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="btn btn-outline"
          >
            <Upload size={15} /> Importar respaldo
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={handleImport}
            aria-label="Archivo de respaldo JSON"
          />
          {confirmReset ? (
            <span className="inline-flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  resetAll();
                  setConfirmReset(false);
                  setMsg("Progreso reiniciado. Empiezas de cero.");
                }}
                className="btn btn-sm fb-bad text-bad hover:brightness-95"
              >
                <Trash2 size={15} /> Sí, borrar todo
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="btn btn-ghost btn-sm"
              >
                Cancelar
              </button>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="btn btn-ghost text-bad"
            >
              <Trash2 size={15} /> Reiniciar progreso
            </button>
          )}
        </div>
        {msg && <p className="mt-3 text-xs font-semibold text-accent">{msg}</p>}
      </section>

      <p className="pb-2 text-center text-xs text-ink3">
        Última actualización:{" "}
        {progress.updatedAt
          ? new Date(progress.updatedAt).toLocaleString("es-MX", {
              day: "numeric",
              month: "short",
              hour: "2-digit",
              minute: "2-digit",
            })
          : "—"}
        {" · "}
        {formatDateShort(today)}
      </p>
    </div>
  );
}
