import {
  ArrowRight,
  ChevronRight,
  Clock,
  Dumbbell,
  Images,
  ListChecks,
  Microscope,
  Play,
  RefreshCw,
  ScanEye,
  Sparkles,
  Trophy,
} from "lucide-react";
import {
  ALL_FLASHCARDS,
  ALL_QUESTIONS,
  IMAGE_QUESTIONS,
  SYSTEMS,
  accentOf,
} from "../data";
import { UNITS } from "../data/unidades";
import { dueCount, freshCount } from "../lib/progress";
import { useStore } from "../lib/store-context";
import { ProgressBar } from "../components/ProgressBar";
import { SystemGlyph } from "../components/SystemGlyph";

export function Practicar() {
  const { progress } = useStore();
  const due = dueCount(progress, ALL_FLASHCARDS);
  const fresh = freshCount(progress, ALL_FLASHCARDS);

  const modes = [
    {
      href: "#/quiz/mixto",
      icon: <Play size={20} />,
      tint: "var(--accent)",
      title: "Sesión rápida",
      desc: "10 preguntas al azar de todo SOMA, con explicación inmediata en capas.",
      meta: "≈ 5 min",
      cta: "Empezar",
    },
    {
      href: "#/simulacro",
      icon: <Trophy size={20} />,
      tint: "var(--gold)",
      title: "Simulacro cronometrado",
      desc: "15, 25 o 40 preguntas con tiempo, sin pistas y de todo SOMA o un sistema.",
      meta: "15 / 25 / 40 preguntas",
      cta: "Configurar",
    },
    {
      href: "#/identificacion",
      icon: <ScanEye size={20} />,
      tint: "var(--subj-histologia)",
      title: "Identificación rápida",
      desc: `${IMAGE_QUESTIONS.length} preguntas con imagen: reconoce la estructura en 15 segundos.`,
      meta: "15 s por imagen",
      cta: "Empezar ronda",
    },
    {
      href: "#/quiz/examen",
      icon: <ListChecks size={20} />,
      tint: "var(--subj-anatomia)",
      title: "Examen mixto",
      desc: "20 preguntas de todos los sistemas sin retroalimentación hasta el final.",
      meta: "20 preguntas",
      cta: "Presentar",
    },
    {
      href: "#/repaso",
      icon: <RefreshCw size={20} />,
      tint: "var(--subj-fisiologia)",
      title: "Repaso espaciado",
      desc: `Tarjetas SM-2 que vuelven justo antes de que las olvides. ${due} por repasar hoy · ${fresh} nuevas.`,
      meta: "SM-2",
      cta: "Repasar tarjetas",
    },
    {
      href: "#/unidades",
      icon: <Microscope size={20} />,
      tint: "var(--sys-urinario)",
      title: "Curso de histología",
      desc: `${UNITS.length} unidades con guía, atlas y preguntas propias. Entra a una unidad y practica solo esa.`,
      meta: `${UNITS.length} unidades`,
      cta: "Ver unidades",
    },
  ];

  return (
    <div className="space-y-8">
      <header>
        <p className="kicker">Ponte a prueba</p>
        <h1 className="mt-1.5 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Practicar
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink2">
          Todos los modos usan el mismo banco:{" "}
          <span className="font-semibold text-ink">
            {ALL_QUESTIONS.length} preguntas
          </span>{" "}
          con explicación, {ALL_FLASHCARDS.length} tarjetas de repaso y{" "}
          {IMAGE_QUESTIONS.length} preguntas con imagen. Cada respuesta suma XP,
          alimenta tu racha y actualiza tu dominio.
        </p>
      </header>

      {/* Modos */}
      <section aria-label="Modos de práctica">
        <h2 className="sr-only">Modos de práctica</h2>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {modes.map((m) => (
            <a
              key={m.href}
              href={m.href}
              className="card card-link group flex flex-col p-5"
            >
              <span
                className="grid h-11 w-11 place-items-center rounded-2xl"
                style={{
                  backgroundColor: `color-mix(in srgb, ${m.tint} 13%, transparent)`,
                  color: m.tint,
                  boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${m.tint} 28%, transparent)`,
                }}
              >
                {m.icon}
              </span>
              <h3 className="mt-4 text-base font-semibold text-ink">
                {m.title}
              </h3>
              <p className="mt-1 flex-1 text-sm leading-relaxed text-ink2">
                {m.desc}
              </p>
              <span className="mt-4 flex items-center justify-between">
                <span className="label-xs">{m.meta}</span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
                  {m.cta}
                  <ArrowRight
                    size={13}
                    className="transition group-hover:translate-x-0.5"
                  />
                </span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Por sistema */}
      <section aria-label="Practicar por sistema">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
              Practicar por sistema
            </h2>
            <p className="mt-1 text-sm text-ink3">
              Cada sistema tiene su banco: base + preguntas de sus unidades de
              histología.
            </p>
          </div>
        </div>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {SYSTEMS.map((s) => {
            const accent = accentOf(s.id);
            const st = progress.answers;
            const answered = s.questions.filter((q) => st[q.id]).length;
            const mastery =
              s.questions.length > 0 ? answered / s.questions.length : 0;
            return (
              <div key={s.id} className="card flex items-center gap-3 p-3.5">
                <SystemGlyph emoji={s.emoji} accent={accent} />
                <div className="min-w-0 flex-1">
                  <a
                    href={`#/sistema/${s.id}`}
                    className="block truncate text-sm font-semibold text-ink hover:underline"
                  >
                    {s.short}
                  </a>
                  <div className="mt-1 flex items-center gap-2">
                    <ProgressBar
                      value={mastery}
                      color={accent}
                      height="h-1.5"
                      className="flex-1"
                      label={`Avance en ${s.name}`}
                    />
                    <span className="num text-[11px] font-semibold text-ink3">
                      {answered}/{s.questions.length}
                    </span>
                  </div>
                </div>
                <a
                  href={`#/quiz/${s.id}`}
                  className="icon-btn"
                  aria-label={`Practicar ${s.name}`}
                  title={`Practicar ${s.name}`}
                >
                  <Play size={15} />
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* Por unidad */}
      <section className="card flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
        <div className="flex items-center gap-3.5">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accentsoft text-accent">
            <Dumbbell size={20} />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-ink">
              ¿Prefieres ir unidad por unidad?
            </h2>
            <p className="mt-0.5 text-xs text-ink3">
              {UNITS.length} unidades de histología, cada una con su quiz y sus
              tarjetas.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <a href="#/unidades" className="btn btn-outline">
            <Microscope size={15} /> Ver unidades
          </a>
          <a href="#/atlas" className="btn btn-outline">
            <Images size={15} /> Atlas
          </a>
        </div>
      </section>

      <p className="flex items-center justify-center gap-2 pb-1 text-xs text-ink3">
        <Sparkles size={13} /> Las opciones se barajan en cada sesión.
        <Clock size={13} className="ml-2" /> El tiempo solo corre en simulacro e
        identificación.
        <ChevronRight size={13} />
      </p>
    </div>
  );
}
