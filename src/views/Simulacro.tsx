import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Check,
  Clock,
  ListChecks,
  Play,
  Timer,
  Trophy,
} from "lucide-react";
import { QuizRunner } from "../components/QuizRunner";
import { ALL_QUESTIONS, SYSTEMS, SYSTEM_MAP, accentOf } from "../data";
import { formatSeconds } from "../lib/format";
import { prepareItem, shuffle } from "../lib/quiz";
import type { QuizItem } from "../lib/quiz";
import { SystemGlyph } from "../components/SystemGlyph";

const COUNTS = [15, 25, 40] as const;
type Count = (typeof COUNTS)[number];
const SECONDS_PER_QUESTION = 60;

interface Run {
  items: QuizItem[];
  seconds: number;
  label: string;
  count: number;
}

function poolFor(scope: string) {
  if (scope === "todo") return ALL_QUESTIONS;
  return SYSTEM_MAP[scope]?.questions ?? ALL_QUESTIONS;
}

export function Simulacro() {
  const [scope, setScope] = useState("todo");
  const [count, setCount] = useState<Count>(25);
  const [seed, setSeed] = useState(0);
  const [run, setRun] = useState<Run | null>(null);

  const pool = useMemo(() => poolFor(scope), [scope]);
  const size = Math.min(count, pool.length);
  const totalSeconds = size * SECONDS_PER_QUESTION;
  const scopeName =
    scope === "todo" ? "Todo SOMA" : (SYSTEM_MAP[scope]?.short ?? "Todo SOMA");

  function start() {
    const items = shuffle(pool).slice(0, size).map(prepareItem);
    setRun({
      items,
      seconds: totalSeconds,
      label: `Simulacro · ${scopeName}`,
      count: size,
    });
    setSeed((s) => s + 1);
  }

  if (run) {
    return (
      <QuizRunner
        key={seed}
        items={run.items}
        kind="exam"
        label={run.label}
        labelIcon={<Trophy size={13} />}
        accent="var(--gold)"
        backHref="#/practicar"
        backLabel="Salir a practicar"
        timeLimitSec={run.seconds}
        recordAsExam
        onRetry={() => setRun(null)}
        retryLabel="Configurar otro simulacro"
      />
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-7">
      <a
        href="#/practicar"
        className="inline-flex items-center gap-1.5 text-sm text-ink2 transition hover:text-ink"
      >
        <ArrowLeft size={16} /> Practicar
      </a>

      <header>
        <p className="kicker">Ponte a prueba</p>
        <h1 className="mt-1.5 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Simulacro cronometrado
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink2">
          Elige el alcance y el tamaño. Respondes sin pistas, puedes moverte
          entre preguntas y al final ves qué falló. El resultado queda en tu
          historial y Todo SOMA incluye banco base + curso de histología.
        </p>
      </header>

      {/* Paso 1: alcance */}
      <section className="card p-5 sm:p-6">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-accentsoft text-accent">
            <ListChecks size={16} />
          </span>
          <h2 className="text-sm font-bold tracking-wide text-ink uppercase">
            1 · Alcance
          </h2>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setScope("todo")}
            aria-pressed={scope === "todo"}
            className={`chip py-1.5 ${scope === "todo" ? "chip-active" : ""}`}
          >
            {scope === "todo" && <Check size={13} />}
            Todo SOMA · {ALL_QUESTIONS.length} preguntas
          </button>
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {SYSTEMS.map((s) => {
            const active = scope === s.id;
            const accent = accentOf(s.id);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setScope(s.id)}
                aria-pressed={active}
                className={`flex items-center gap-3 rounded-2xl border px-3 py-2.5 text-left transition ${
                  active
                    ? "bg-accentsoft"
                    : "border-line bg-surface hover:border-linestrong hover:bg-surface2"
                }`}
                style={
                  active
                    ? {
                        borderColor: accent,
                        boxShadow: `inset 0 0 0 1px ${accent}`,
                      }
                    : undefined
                }
              >
                <SystemGlyph emoji={s.emoji} accent={accent} size="sm" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-ink">
                    {s.short}
                  </span>
                  <span className="num block text-xs text-ink3">
                    {s.questions.length} preguntas
                  </span>
                </span>
                {active && (
                  <Check
                    size={16}
                    className="shrink-0"
                    style={{ color: accent }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Paso 2: tamaño + tiempo */}
      <div className="grid gap-4 md:grid-cols-2">
        <section className="card p-5 sm:p-6">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-accentsoft text-accent">
              <Trophy size={16} />
            </span>
            <h2 className="text-sm font-bold tracking-wide text-ink uppercase">
              2 · Preguntas
            </h2>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {COUNTS.map((c) => {
              const active = count === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCount(c)}
                  aria-pressed={active}
                  className={`rounded-2xl border px-3 py-3 text-center transition ${
                    active
                      ? "border-accent bg-accentsoft text-accent"
                      : "border-line bg-surface text-ink2 hover:border-linestrong hover:text-ink"
                  }`}
                >
                  <span className="num block text-2xl font-bold">{c}</span>
                  <span className="block text-[11px] text-ink3">
                    ≈ {Math.round((c * SECONDS_PER_QUESTION) / 60)} min
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink3">
            Se usarán <span className="font-semibold text-ink2">{size}</span>{" "}
            preguntas de las {pool.length} disponibles en {scopeName}.
            {size < count && " (El banco de este alcance es más chico.)"}
          </p>
        </section>

        <section className="card p-5 sm:p-6">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-warnsoft text-warn">
              <Timer size={16} />
            </span>
            <h2 className="text-sm font-bold tracking-wide text-ink uppercase">
              3 · Tiempo
            </h2>
          </div>
          <p className="num mt-4 font-display text-4xl font-semibold text-ink">
            {formatSeconds(totalSeconds)}
          </p>
          <p className="mt-1 text-xs text-ink3">
            {totalSeconds / 60} minutos · 1 minuto por pregunta
          </p>
          <ul className="mt-4 space-y-1.5 text-sm text-ink2">
            <li className="flex items-start gap-2">
              <Clock size={15} className="mt-0.5 shrink-0 text-ink3" />
              Sin retroalimentación hasta el final.
            </li>
            <li className="flex items-start gap-2">
              <Clock size={15} className="mt-0.5 shrink-0 text-ink3" />
              Puedes volver a preguntas anteriores antes de terminar.
            </li>
            <li className="flex items-start gap-2">
              <Clock size={15} className="mt-0.5 shrink-0 text-ink3" />
              Si se acaba el tiempo, se cierra y califica lo respondido.
            </li>
          </ul>
        </section>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface2 p-5">
        <div>
          <p className="text-sm font-semibold text-ink">
            {size} preguntas · {scopeName} · {totalSeconds / 60} min
          </p>
          <p className="mt-0.5 text-xs text-ink3">
            Queda registrado en tu historial de exámenes.
          </p>
        </div>
        <button type="button" onClick={start} className="btn btn-primary px-6">
          <Play size={16} fill="currentColor" /> Comenzar simulacro
        </button>
      </div>
    </div>
  );
}
