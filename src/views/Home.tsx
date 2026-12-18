import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Clock,
  Flame,
  Images,
  Microscope,
  Play,
  Quote,
  RefreshCw,
  ScanEye,
  Sparkles,
  Stethoscope,
  Target,
  Trophy,
} from "lucide-react";
import {
  ALL_FLASHCARDS,
  ALL_QUESTIONS,
  ATLAS,
  IMAGE_QUESTIONS,
  SYSTEMS,
  SYSTEM_COUNTS,
  accentOf,
} from "../data";
import { BOOKS } from "../data/books";
import { UNITS } from "../data/unidades";
import { formatDateLong, greeting, todayISO } from "../lib/dates";
import {
  answeredToday,
  dueCount,
  effectiveStreak,
  freshCount,
  globalStats,
  levelInfo,
  overallMastery,
} from "../lib/progress";
import { useStore } from "../lib/store-context";
import { ProgressBar } from "../components/ProgressBar";
import { Ring } from "../components/Ring";
import { SystemGlyph } from "../components/SystemGlyph";

function dayOfYear(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  return Math.floor((now.getTime() - start.getTime()) / 86_400_000);
}

const PEARLS = SYSTEMS.flatMap((s) =>
  s.clinical.map((text) => ({ text, systemId: s.id, systemName: s.name })),
);

function StatCard({
  icon,
  label,
  value,
  sub,
  tint,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
  tint: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="card p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="label-xs">{label}</span>
        <span
          className="grid h-8 w-8 place-items-center rounded-xl"
          style={{
            backgroundColor: `color-mix(in srgb, ${tint} 13%, transparent)`,
            color: tint,
          }}
        >
          {icon}
        </span>
      </div>
      <p className="num mt-2 text-2xl font-bold tracking-tight text-ink">
        {value}
      </p>
      <p className="mt-0.5 text-xs text-ink3">{sub}</p>
      {children}
    </div>
  );
}

export function Home() {
  const { progress } = useStore();

  const today = answeredToday(progress);
  const goal = progress.dailyGoal;
  const goalPct = goal > 0 ? Math.min(1, today / goal) : 0;
  const streak = effectiveStreak(progress);
  const g = globalStats(progress, ALL_QUESTIONS);
  const lvl = levelInfo(progress.xp);
  const due = dueCount(progress, ALL_FLASHCARDS);
  const fresh = freshCount(progress, ALL_FLASHCARDS);
  const mastery = overallMastery(progress, SYSTEMS);
  const pearl = PEARLS[dayOfYear() % PEARLS.length];
  const featured = SYSTEMS.slice(0, 6);

  return (
    <div className="space-y-8">
      {/* Encabezado */}
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="kicker">
            {greeting()} · {formatDateLong(todayISO())}
          </p>
          <h1 className="mt-1.5 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Tu atlas vivo
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className="chip text-gold">
            <Flame size={14} /> {streak} {streak === 1 ? "día" : "días"} de
            racha
          </span>
          <span className="chip text-accent">
            <Sparkles size={14} /> Nivel {lvl.level}
          </span>
        </div>
      </header>

      {/* Portada */}
      <section className="card relative overflow-hidden animate-fade-up">
        <div
          className="paper-grid paper-grid-fade pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--accent) 32%, transparent), transparent 65%)",
          }}
          aria-hidden="true"
        />
        <div className="relative grid gap-8 p-6 sm:p-9 lg:grid-cols-[1.35fr_1fr] lg:items-center">
          <div>
            <p className="chip text-ink3">
              <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-accent" />
              SOMA · Atlas vivo del cuerpo humano
            </p>
            <h2 className="mt-4 font-display text-[2.1rem] leading-[1.05] font-semibold tracking-tight text-ink sm:text-[2.75rem]">
              El cuerpo humano,{" "}
              <em className="text-accent not-italic">
                en un cuaderno que sí se entiende.
              </em>
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink2">
              Anatomía, histología y fisiología con su fuente: guías de estudio
              (qué, por qué, cómo y trampas), 25 unidades de histología con
              microfotografías reales, banco de preguntas con explicación en
              capas, simulacros con tiempo y repaso espaciado.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a href="#/quiz/mixto" className="btn btn-primary">
                <Play size={15} fill="currentColor" /> Sesión rápida · 10
              </a>
              <a href="#/simulacro" className="btn btn-outline">
                <Trophy size={15} /> Simulacro
              </a>
              <a href="#/identificacion" className="btn btn-outline">
                <ScanEye size={15} /> Identificación
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              {
                n: SYSTEM_COUNTS.questions,
                l: "preguntas con explicación",
                icon: <Target size={15} />,
              },
              {
                n: SYSTEM_COUNTS.units,
                l: "unidades de histología",
                icon: <Microscope size={15} />,
              },
              {
                n: ATLAS.length,
                l: "láminas y figuras de atlas",
                icon: <Images size={15} />,
              },
              {
                n: SYSTEM_COUNTS.flashcards,
                l: "tarjetas de repaso",
                icon: <RefreshCw size={15} />,
              },
            ].map((s) => (
              <div
                key={s.l}
                className="rounded-2xl border border-line bg-surface/80 p-4 backdrop-blur"
              >
                <span className="flex items-center gap-1.5 text-ink3">
                  {s.icon}
                </span>
                <p className="num mt-2 font-display text-3xl font-semibold text-ink">
                  {s.n}
                </p>
                <p className="mt-0.5 text-xs leading-snug text-ink3">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resumen de hoy */}
      <section
        className="grid grid-cols-2 gap-3 lg:grid-cols-4"
        aria-label="Resumen de hoy"
      >
        <a
          href="#/progreso"
          className="card card-link flex items-center gap-4 p-4"
        >
          <Ring
            value={goalPct}
            size={56}
            stroke={5}
            ariaLabel={`Meta diaria: ${today} de ${goal}`}
          >
            <span className="num text-sm font-bold text-ink">{today}</span>
          </Ring>
          <div>
            <p className="label-xs">Meta diaria</p>
            <p className="num mt-0.5 text-lg font-bold text-ink">
              {today}
              <span className="text-sm font-medium text-ink3">/{goal}</span>
            </p>
            <p className="text-xs text-ink3">preguntas hoy</p>
          </div>
        </a>
        <StatCard
          icon={<Flame size={16} />}
          label="Racha"
          value={`${streak} ${streak === 1 ? "día" : "días"}`}
          sub={`Mejor racha: ${progress.bestStreak}`}
          tint="var(--gold)"
        />
        <StatCard
          icon={<Target size={16} />}
          label="Precisión"
          value={g.attempts > 0 ? `${Math.round(g.pct * 100)}%` : "—"}
          sub={`${g.correct} correctas de ${g.attempts} intentos`}
          tint="var(--subj-histologia)"
        />
        <StatCard
          icon={<Sparkles size={16} />}
          label={`Nivel ${lvl.level}`}
          value={`${progress.xp} XP`}
          sub={`${lvl.into}/${lvl.per} para el nivel ${lvl.level + 1}`}
          tint="var(--accent)"
        >
          <ProgressBar
            value={lvl.pct}
            height="h-1.5"
            className="mt-2.5"
            label="Progreso de nivel"
          />
        </StatCard>
      </section>

      {/* Dominio global */}
      <section className="card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-ink">
              Dominio del cuerpo humano
            </p>
            <p className="text-xs text-ink3">
              Preguntas que ya respondiste bien al menos una vez:{" "}
              {Math.round(mastery * 100)}%
            </p>
          </div>
          <a
            href="#/sistemas"
            className="inline-flex items-center gap-1 text-xs font-semibold text-accent transition hover:opacity-80"
          >
            Explorar sistemas <ArrowRight size={14} />
          </a>
        </div>
        <ProgressBar
          value={mastery}
          className="mt-3"
          height="h-2.5"
          label="Dominio global"
        />
      </section>

      {/* Práctica de hoy */}
      <section aria-label="Práctica de hoy">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
              Práctica de hoy
            </h2>
            <p className="mt-1 text-sm text-ink3">
              Tres formas de poner a prueba lo que sabes.
            </p>
          </div>
          <a
            href="#/practicar"
            className="hidden items-center gap-1 text-xs font-semibold text-accent transition hover:opacity-80 sm:inline-flex"
          >
            Ver todo <ArrowRight size={14} />
          </a>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <a href="#/simulacro" className="card card-link flex flex-col p-5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-warnsoft text-warn">
              <Trophy size={18} />
            </span>
            <h3 className="mt-3.5 text-base font-semibold text-ink">
              Simulacro con tiempo
            </h3>
            <p className="mt-1 flex-1 text-sm leading-relaxed text-ink2">
              15, 25 o 40 preguntas cronometradas, de todo SOMA o de un sistema.
              Sin pistas hasta el final.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent">
              Configurar <ArrowRight size={13} />
            </span>
          </a>
          <a
            href="#/identificacion"
            className="card card-link flex flex-col p-5"
          >
            <span
              className="grid h-10 w-10 place-items-center rounded-xl text-[var(--subj-histologia)]"
              style={{
                backgroundColor:
                  "color-mix(in srgb, var(--subj-histologia) 13%, transparent)",
              }}
            >
              <ScanEye size={18} />
            </span>
            <h3 className="mt-3.5 text-base font-semibold text-ink">
              Identificación rápida
            </h3>
            <p className="mt-1 flex-1 text-sm leading-relaxed text-ink2">
              {IMAGE_QUESTIONS.length} preguntas con microfotografía: reconoce
              la estructura contra reloj, con 15 segundos por imagen.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent">
              Empezar ronda <ArrowRight size={13} />
            </span>
          </a>
          <a href="#/repaso" className="card card-link flex flex-col p-5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-accentsoft text-accent">
              <RefreshCw size={18} />
            </span>
            <h3 className="mt-3.5 text-base font-semibold text-ink">
              Repaso espaciado
            </h3>
            <p className="mt-1 flex-1 text-sm leading-relaxed text-ink2">
              Tarjetas SM-2 que vuelven justo antes de que las olvides.{" "}
              <span className="font-semibold text-ink">{due}</span> por repasar
              hoy · <span className="font-semibold text-ink">{fresh}</span>{" "}
              nuevas.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent">
              Repasar tarjetas <ArrowRight size={13} />
            </span>
          </a>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Sistemas destacados */}
        <section className="min-w-0 lg:col-span-2">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
                Empieza por un sistema
              </h2>
              <p className="mt-1 text-sm text-ink3">
                Doce mundos por explorar, cada uno con guía, teoría, práctica y
                tarjetas.
              </p>
            </div>
            <a
              href="#/sistemas"
              className="hidden items-center gap-1 text-xs font-semibold text-accent transition hover:opacity-80 sm:inline-flex"
            >
              Ver los 12 <ArrowRight size={14} />
            </a>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {featured.map((s) => {
              const accent = accentOf(s.id);
              return (
                <a
                  key={s.id}
                  href={`#/sistema/${s.id}`}
                  className="card card-link group flex items-center gap-3.5 p-4"
                >
                  <SystemGlyph emoji={s.emoji} accent={accent} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-ink">
                      {s.name}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-ink3">
                      {s.tagline}
                    </span>
                  </span>
                  <ChevronRight
                    size={18}
                    className="shrink-0 text-ink3 transition group-hover:translate-x-0.5 group-hover:text-ink"
                  />
                </a>
              );
            })}
          </div>
          <a
            href="#/sistemas"
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent sm:hidden"
          >
            Ver los 12 sistemas <ArrowRight size={14} />
          </a>
        </section>

        {/* Columna derecha */}
        <div className="min-w-0 space-y-4">
          <section
            className="relative overflow-hidden rounded-2xl border border-line p-5"
            style={{
              background:
                "linear-gradient(135deg, color-mix(in srgb, var(--gold) 12%, var(--surface)) 0%, var(--surface) 70%)",
            }}
            aria-label="Perla clínica del día"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.16em] text-gold uppercase">
                <Stethoscope size={14} /> Perla del día
              </span>
              <Quote size={18} className="text-gold/40" />
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-ink">
              {pearl.text}
            </p>
            <a
              href={`#/sistema/${pearl.systemId}`}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gold transition hover:opacity-80"
            >
              {pearl.systemName} <ArrowRight size={13} />
            </a>
          </section>

          <a href="#/unidades" className="card card-link block p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-accentsoft text-accent">
                <Microscope size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="text-sm font-semibold text-ink">
                  Curso de histología
                </h2>
                <p className="text-xs text-ink3">
                  {UNITS.length} unidades · de la célula al aparato digestivo
                </p>
              </div>
              <ArrowRight size={16} className="text-ink3" />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-ink2">
              Cada unidad trae guía (qué, por qué, cómo, trampas), fisiología,
              atlas con microfotografías y preguntas con explicación en tres
              capas.
            </p>
          </a>

          <section className="card p-3">
            <h2 className="label-xs px-2 pt-1.5">Atajos</h2>
            <nav
              className="mt-1.5 flex flex-col"
              aria-label="Atajos de estudio"
            >
              <a
                href="#/atlas"
                className="flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-sm text-ink2 transition hover:bg-surface2 hover:text-ink"
              >
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-accentsoft text-accent">
                  <Images size={15} />
                </span>
                Atlas de imágenes
                <span className="ml-auto text-xs text-ink3">
                  {ATLAS.length} láminas
                </span>
              </a>
              <a
                href="#/repaso"
                className="flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-sm text-ink2 transition hover:bg-surface2 hover:text-ink"
              >
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-accentsoft text-accent">
                  <Clock size={15} />
                </span>
                Repaso espaciado
                <span className="ml-auto text-xs text-ink3">
                  {due} por repasar
                </span>
              </a>
              <a
                href="#/biblioteca"
                className="flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-sm text-ink2 transition hover:bg-surface2 hover:text-ink"
              >
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-accentsoft text-accent">
                  <BookOpen size={15} />
                </span>
                Biblioteca
                <span className="ml-auto text-xs text-ink3">
                  {BOOKS.length} libros
                </span>
              </a>
              <a
                href="#/progreso"
                className="flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-sm text-ink2 transition hover:bg-surface2 hover:text-ink"
              >
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-accentsoft text-accent">
                  <Sparkles size={15} />
                </span>
                Mi progreso
                <span className="ml-auto text-xs text-ink3">
                  {todayISO() === progress.lastStudyDay ? "hoy ✓" : "—"}
                </span>
              </a>
            </nav>
          </section>
        </div>
      </div>

      <p className="pt-2 text-center text-xs text-ink3">
        SOMA es material de estudio basado en Ross, Moore, Guyton y Nielsen.
        Verifica siempre en tu libro.
      </p>
    </div>
  );
}
