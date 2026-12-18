import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  ListChecks,
  Play,
} from "lucide-react";
import { SYSTEMS, SYSTEM_MAP, accentOf, unitsOf } from "../data";
import { useStore } from "../lib/store-context";
import { systemStats } from "../lib/progress";
import { SUBJECTS } from "../types";
import { BodyMap } from "../components/BodyMap";
import { ProgressBar } from "../components/ProgressBar";
import { SystemGlyph } from "../components/SystemGlyph";

export function Systems() {
  const { progress } = useStore();
  const [focus, setFocus] = useState<string | null>(null);

  const fallbackId =
    progress.visitedSystems.length > 0
      ? progress.visitedSystems[progress.visitedSystems.length - 1]
      : "cardiovascular";
  const shownId = focus && SYSTEM_MAP[focus] ? focus : fallbackId;
  const shown = SYSTEM_MAP[shownId] ?? SYSTEMS[0];
  const shownStats = systemStats(progress, shown);
  const shownAccent = accentOf(shown.id);
  const shownUnits = unitsOf(shown.id);

  return (
    <div className="space-y-8">
      <header>
        <p className="kicker">Explora</p>
        <h1 className="mt-1.5 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Los 12 sistemas del cuerpo
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink2">
          Toca un punto del mapa para ver el sistema, o elige una tarjeta. Cada
          uno reúne guía de estudio, conceptos de anatomía, histología y
          fisiología con su fuente, perlas clínicas, preguntas y tarjetas.
        </p>
      </header>

      {/* Mapa corporal interactivo */}
      <section className="card overflow-hidden p-5 sm:p-7">
        <div className="paper-grid -m-5 grid items-center gap-6 p-5 sm:-m-7 sm:p-7 md:grid-cols-[minmax(0,300px)_1fr]">
          <div className="relative">
            <BodyMap
              activeId={shownId}
              onHover={setFocus}
              onOpen={(id) => {
                window.location.hash = `#/sistema/${id}`;
              }}
            />
            <p className="mt-1 text-center text-[11px] text-ink3">
              Cada punto es un sistema · toca o pasa el cursor
            </p>
          </div>

          <div key={shown.id} className="animate-pop">
            <div className="flex items-start gap-4">
              <SystemGlyph emoji={shown.emoji} accent={shownAccent} size="xl" />
              <div className="min-w-0">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  {shown.name}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-ink2">
                  {shown.tagline}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="chip font-semibold">
                <BookOpen size={13} className="text-ink3" />
                {shown.anatomia.length +
                  shown.histologia.length +
                  shown.fisiologia.length}{" "}
                conceptos
              </span>
              <span className="chip font-semibold">
                <ListChecks size={13} className="text-ink3" />
                {shown.questions.length} preguntas
              </span>
              <span className="chip font-semibold">
                <Play size={13} className="text-ink3" />
                {shown.flashcards.length} tarjetas
              </span>
              {shownUnits.length > 0 && (
                <span className="chip font-semibold">
                  <span aria-hidden="true">🔬</span> {shownUnits.length}{" "}
                  {shownUnits.length === 1 ? "unidad" : "unidades"}
                </span>
              )}
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between text-xs text-ink3">
                <span>Tu dominio</span>
                <span className="num font-semibold text-ink2">
                  {shownStats.mastered}/{shownStats.totalQuestions} preguntas ·{" "}
                  {Math.round(shownStats.mastery * 100)}%
                </span>
              </div>
              <ProgressBar
                value={shownStats.mastery}
                color={shownAccent}
                className="mt-2"
                label={`Dominio de ${shown.name}`}
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a href={`#/sistema/${shown.id}`} className="btn btn-primary">
                Explorar sistema <ArrowRight size={15} />
              </a>
              <a href={`#/quiz/${shown.id}`} className="btn btn-outline">
                Practicar ahora
              </a>
            </div>

            <div className="mt-5 flex flex-wrap gap-3 text-[11px] text-ink3">
              {SUBJECTS.map((s) => (
                <span key={s.id} className="inline-flex items-center gap-1.5">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: s.color }}
                  />
                  {s.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cuadrícula de sistemas */}
      <section aria-label="Lista de sistemas">
        <h2 className="sr-only">Todos los sistemas</h2>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {SYSTEMS.map((s) => {
            const accent = accentOf(s.id);
            const st = systemStats(progress, s);
            const conceptCount =
              s.anatomia.length + s.histologia.length + s.fisiologia.length;
            const uCount = unitsOf(s.id).length;
            return (
              <a
                key={s.id}
                href={`#/sistema/${s.id}`}
                className="card card-link group flex flex-col p-4"
              >
                <div className="flex items-start gap-3">
                  <SystemGlyph emoji={s.emoji} accent={accent} />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm leading-snug font-semibold text-ink">
                      {s.name}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-ink3">
                      {s.short}
                    </p>
                  </div>
                  <ChevronRight
                    size={18}
                    className="shrink-0 text-ink3 transition group-hover:translate-x-0.5 group-hover:text-ink"
                  />
                </div>
                <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-ink2">
                  {s.tagline}
                </p>
                <div className="mt-auto pt-4">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-ink3">
                    <span className="num">
                      {conceptCount} conceptos · {s.questions.length} preg. ·{" "}
                      {s.flashcards.length} tarj.
                      {uCount > 0 ? ` · ${uCount} unid.` : ""}
                    </span>
                    <span className="num font-semibold text-ink2">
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
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
