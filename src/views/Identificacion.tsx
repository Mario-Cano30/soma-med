import { useMemo, useState } from "react";
import { ArrowLeft, Check, Eye, Play, ScanEye, Timer, Zap } from "lucide-react";
import { QuizRunner } from "../components/QuizRunner";
import { IMAGE_QUESTIONS, SYSTEMS, accentOf } from "../data";
import { UNITS } from "../data/unidades";
import { prepareItem, shuffle } from "../lib/quiz";
import type { QuizItem } from "../lib/quiz";
import type { Question } from "../types";

const ROUND_SIZE = 10;
const SECONDS_PER_QUESTION = 15;

// Mapa unidad → sistema (para filtrar las preguntas con imagen por sistema).
const SYSTEM_OF_UNIT: Record<string, string> = Object.fromEntries(
  UNITS.map((u) => [u.id, u.systemId]),
);

interface Run {
  items: QuizItem[];
  seed: number;
}

function imagePool(scope: string): Question[] {
  if (scope === "todo") return IMAGE_QUESTIONS;
  return IMAGE_QUESTIONS.filter(
    (q) => q.unitId && SYSTEM_OF_UNIT[q.unitId] === scope,
  );
}

export function Identificacion() {
  const [scope, setScope] = useState("todo");
  const [run, setRun] = useState<Run | null>(null);

  const pool = useMemo(() => imagePool(scope), [scope]);
  const scopes = useMemo(
    () =>
      SYSTEMS.map((s) => ({
        id: s.id,
        short: s.short,
        emoji: s.emoji,
        accent: accentOf(s.id),
        n: imagePool(s.id).length,
      })).filter((s) => s.n > 0),
    [],
  );

  function start() {
    const items = shuffle(pool)
      .slice(0, Math.min(ROUND_SIZE, pool.length))
      .map(prepareItem);
    setRun({ items, seed: Date.now() });
  }

  if (run) {
    return (
      <QuizRunner
        key={run.seed}
        items={run.items}
        kind="practice"
        label={`Identificación · ${SECONDS_PER_QUESTION} s`}
        labelIcon={<ScanEye size={13} />}
        accent="var(--subj-histologia)"
        backHref="#/practicar"
        backLabel="Salir a practicar"
        perQuestionSec={SECONDS_PER_QUESTION}
        bigImages
        onRetry={() => setRun(null)}
        retryLabel="Nueva ronda"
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
        <p className="kicker">Ojo clínico</p>
        <h1 className="mt-1.5 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Identificación rápida
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink2">
          Mira la microfotografía o el esquema, decide qué estructura es y
          responde antes de que se acabe el tiempo.{" "}
          <span className="font-semibold text-ink">
            {SECONDS_PER_QUESTION} segundos por imagen
          </span>
          , {ROUND_SIZE} imágenes por ronda. Si el tiempo se agota, cuenta como
          fallo y pasa a la siguiente.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="card p-5 md:col-span-2">
          <h2 className="label-xs">Elige el alcance</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setScope("todo")}
              aria-pressed={scope === "todo"}
              className={`chip py-1.5 ${scope === "todo" ? "chip-active" : ""}`}
            >
              {scope === "todo" && <Check size={13} />}
              Todo SOMA · {IMAGE_QUESTIONS.length}
            </button>
            {scopes.map((s) => {
              const active = scope === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setScope(s.id)}
                  aria-pressed={active}
                  className={`chip py-1.5 ${active ? "chip-active" : ""}`}
                  style={
                    active
                      ? {
                          borderColor: s.accent,
                          backgroundColor: `color-mix(in srgb, ${s.accent} 12%, transparent)`,
                          color: s.accent,
                        }
                      : undefined
                  }
                >
                  <span aria-hidden="true">{s.emoji}</span> {s.short} · {s.n}
                </button>
              );
            })}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-ink3">
            Cada ronda toma hasta {ROUND_SIZE} preguntas con imagen de{" "}
            <span className="font-semibold text-ink2">{pool.length}</span>{" "}
            disponibles. Las opciones se barajan en cada ronda.
          </p>
          <button
            type="button"
            onClick={start}
            className="btn btn-primary mt-5"
            disabled={pool.length === 0}
          >
            <Play size={15} fill="currentColor" /> Empezar ronda
          </button>
        </div>

        <div className="card-soft p-5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-accentsoft text-accent">
            <Eye size={18} />
          </span>
          <h2 className="mt-3 text-sm font-semibold text-ink">
            Cómo mirar una lámina
          </h2>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ink2">
            <li className="flex items-start gap-2">
              <Zap size={14} className="mt-1 shrink-0 text-accent" />
              Forma y tinción: ¿H&E, PAS, tricrómico, MET?
            </li>
            <li className="flex items-start gap-2">
              <Zap size={14} className="mt-1 shrink-0 text-accent" />
              Arquitectura: capas, superficies libres, luces.
            </li>
            <li className="flex items-start gap-2">
              <Zap size={14} className="mt-1 shrink-0 text-accent" />
              Célula estrella: núcleo, gránulos, especialización.
            </li>
            <li className="flex items-start gap-2">
              <Zap size={14} className="mt-1 shrink-0 text-accent" />
              Amplía la imagen antes de arriesgar.
            </li>
          </ul>
        </div>
      </div>

      <p className="flex items-center gap-2 text-xs text-ink3">
        <Timer size={14} /> El cronómetro corre por pregunta y se detiene al
        responder.
      </p>
    </div>
  );
}
