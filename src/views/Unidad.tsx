import { useState } from "react";
import type { ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  CircleHelp,
  GitBranch,
  Image as ImageIcon,
  Lightbulb,
  ListChecks,
  RefreshCw,
  ShieldAlert,
  Stethoscope,
  Target,
  ZoomIn,
} from "lucide-react";
import { Lightbox } from "../components/Lightbox";
import type { LightboxItem } from "../components/Lightbox";
import { UnitDiagram } from "../components/diagrams/UnitDiagram";
import { SYSTEM_MAP, accentOf } from "../data";
import { STUDY_PATH, UNITS, UNIT_MAP, findUnit } from "../data/unidades";
import type { AtlasPlate } from "../types";

function plateMeta(p: AtlasPlate): string {
  return [p.kind, p.stain, p.source].filter(Boolean).join(" · ");
}

function GuideCard({
  icon,
  label,
  text,
  accent,
  tone = "normal",
}: {
  icon: ReactNode;
  label: string;
  text: string;
  accent: string;
  tone?: "normal" | "key" | "warn";
}) {
  const bg =
    tone === "key"
      ? `color-mix(in srgb, ${accent} 9%, var(--surface))`
      : tone === "warn"
        ? "var(--warn-soft)"
        : "var(--surface)";
  const border =
    tone === "key"
      ? `color-mix(in srgb, ${accent} 38%, transparent)`
      : tone === "warn"
        ? "color-mix(in srgb, var(--warn) 30%, transparent)"
        : "var(--line)";
  return (
    <section
      className="rounded-2xl border p-4 sm:p-5"
      style={{ backgroundColor: bg, borderColor: border }}
    >
      <div className="flex items-center gap-2">
        <span
          className="grid h-7 w-7 place-items-center rounded-lg"
          style={{
            backgroundColor:
              tone === "warn"
                ? "color-mix(in srgb, var(--warn) 16%, transparent)"
                : `color-mix(in srgb, ${accent} 14%, transparent)`,
            color: tone === "warn" ? "var(--warn)" : accent,
          }}
        >
          {icon}
        </span>
        <h2
          className="text-xs font-bold tracking-[0.14em] uppercase"
          style={{ color: tone === "warn" ? "var(--warn)" : accent }}
        >
          {label}
        </h2>
      </div>
      <p className="mt-2.5 text-sm leading-relaxed text-ink2 sm:text-[15px]">
        {text}
      </p>
    </section>
  );
}

export function Unidad({ id }: { id: string }) {
  const unit = findUnit(id);
  const [zoom, setZoom] = useState<number | null>(null);

  if (!unit) {
    return (
      <div className="card mx-auto max-w-md p-8 text-center">
        <p className="text-4xl" aria-hidden="true">
          🔎
        </p>
        <h1 className="mt-3 font-display text-2xl font-semibold text-ink">
          No encontramos esa unidad
        </h1>
        <p className="mt-2 text-sm text-ink2">
          El enlace puede estar mal escrito. Vuelve al curso y elige una de las{" "}
          {UNITS.length} unidades.
        </p>
        <a href="#/unidades" className="btn btn-primary mt-5">
          Ver unidades <ArrowRight size={15} />
        </a>
      </div>
    );
  }

  const sys = SYSTEM_MAP[unit.systemId];
  const accent = accentOf(unit.systemId);
  const k = unit.knowledge;
  const idx = UNITS.findIndex((u) => u.id === unit.id);
  const prev = idx > 0 ? UNITS[idx - 1] : undefined;
  const next = idx < UNITS.length - 1 ? UNITS[idx + 1] : undefined;
  const level = STUDY_PATH.findIndex((l) => l.units.includes(unit.id));
  const levelInfo = level >= 0 ? STUDY_PATH[level] : undefined;
  const plates = unit.atlas;
  const lbItems: LightboxItem[] = plates.map((p) => ({
    image: p.image,
    title: p.title,
    meta: plateMeta(p),
    caption:
      [p.identify, p.fn, p.caption].filter(Boolean).join(" · ") || undefined,
  }));
  const corr = (unit.corr ?? []).filter((c) => UNIT_MAP[c.unitId]);
  const imageQuestions = unit.questions.filter((q) => q.images?.length).length;

  return (
    <div className="space-y-8">
      <a
        href="#/unidades"
        className="inline-flex items-center gap-1.5 text-sm text-ink2 transition hover:text-ink"
      >
        <ArrowLeft size={16} /> Curso de histología
      </a>

      {/* Encabezado */}
      <header className="flex flex-wrap items-start justify-between gap-5">
        <div className="flex min-w-0 items-start gap-4">
          <span
            className="relative grid h-16 w-16 shrink-0 place-items-center rounded-[1.25rem] text-4xl"
            style={{
              backgroundColor: `color-mix(in srgb, ${accent} 13%, transparent)`,
              boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${accent} 32%, transparent)`,
            }}
            aria-hidden="true"
          >
            {unit.emoji}
            <span
              className="num absolute -top-1.5 -left-1.5 grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-[11px] font-bold text-accentink"
              style={{ backgroundColor: accent }}
            >
              {unit.n}
            </span>
          </span>
          <div className="min-w-0">
            <p
              className="text-[11px] font-bold tracking-[0.18em] uppercase"
              style={{ color: accent }}
            >
              Unidad {unit.n} de {UNITS.length}
              {levelInfo ? ` · ${levelInfo.name.split("·")[0].trim()}` : ""}
            </p>
            <h1 className="mt-1 font-display text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-4xl">
              {unit.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink2">
              {k.what}
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              {sys && (
                <a
                  href={`#/sistema/${sys.id}`}
                  className="chip font-semibold transition hover:border-linestrong"
                  style={{ color: accent }}
                >
                  {sys.emoji} {sys.name}
                </a>
              )}
              <span className="chip font-semibold">
                <ListChecks size={13} className="text-accent" />{" "}
                {unit.questions.length} preguntas
              </span>
              <span className="chip font-semibold">
                <BookOpen size={13} className="text-accent" />{" "}
                {unit.flashcards.length} tarjetas
              </span>
              <span className="chip font-semibold">
                <ImageIcon size={13} className="text-accent" /> {plates.length}{" "}
                láminas
              </span>
              {imageQuestions > 0 && (
                <span className="chip font-semibold">
                  <Target size={13} className="text-accent" /> {imageQuestions}{" "}
                  con imagen
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col gap-2 sm:w-auto">
          <a href={`#/quiz/u-${unit.id}`} className="btn btn-primary">
            <ListChecks size={15} /> Practicar esta unidad
          </a>
          <div className="grid grid-cols-2 gap-2">
            <a href={`#/repaso/u-${unit.id}`} className="btn btn-outline">
              <RefreshCw size={14} /> Tarjetas
            </a>
            <a href="#/identificacion" className="btn btn-outline">
              <Target size={14} /> Con imagen
            </a>
          </div>
        </div>
      </header>

      {/* Esquema de la unidad */}
      <section className="card p-4 sm:p-5" aria-label="Esquema de la unidad">
        <UnitDiagram
          unitId={unit.id}
          systemId={unit.systemId}
          className="mx-auto w-full max-w-2xl"
        />
        <p className="mt-2 text-center text-xs text-ink3">
          Esquema de la unidad · {unit.short}
        </p>
      </section>

      {/* Guía de estudio */}
      <section aria-label="Guía de estudio">
        <div className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: accent }}
          />
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            Guía de estudio
          </h2>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <GuideCard
            icon={<CircleHelp size={15} />}
            label="¿Qué es?"
            text={k.what}
            accent={accent}
          />
          <GuideCard
            icon={<Lightbulb size={15} />}
            label="¿Por qué importa?"
            text={k.why}
            accent={accent}
          />
          <GuideCard
            icon={<GitBranch size={15} />}
            label="¿Cómo funciona?"
            text={k.how}
            accent={accent}
          />
          <GuideCard
            icon={<ShieldAlert size={15} />}
            label="Trampas de examen"
            text={k.traps}
            accent={accent}
            tone="warn"
          />
          {k.keyRule && (
            <GuideCard
              icon={<Target size={15} />}
              label="Regla clave"
              text={k.keyRule}
              accent={accent}
              tone="key"
            />
          )}
          {k.clinical && (
            <GuideCard
              icon={<Stethoscope size={15} />}
              label="Conexión clínica"
              text={k.clinical}
              accent={accent}
            />
          )}
        </div>
      </section>

      {/* En simple + Fisiología */}
      {(unit.simple || unit.physiology) && (
        <section className="grid gap-4 lg:grid-cols-2">
          {unit.simple && (
            <article className="card p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-accentsoft text-accent">
                  <Lightbulb size={16} />
                </span>
                <h2 className="text-sm font-bold tracking-wide text-ink uppercase">
                  En simple
                </h2>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-ink2 sm:text-base">
                {unit.simple}
              </p>
            </article>
          )}
          {unit.physiology && (
            <article
              className="card p-5 sm:p-6"
              style={{
                backgroundImage: `linear-gradient(135deg, color-mix(in srgb, ${accent} 8%, transparent), transparent 60%)`,
              }}
            >
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-accentsoft text-accent">
                  <Brain size={16} />
                </span>
                <h2 className="text-sm font-bold tracking-wide text-ink uppercase">
                  Fisiología integradora
                </h2>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-ink2">
                {unit.physiology}
              </p>
            </article>
          )}
        </section>
      )}

      {/* Atlas de la unidad */}
      {plates.length > 0 && (
        <section aria-label="Atlas de la unidad">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
                Atlas de la unidad
              </h2>
              <p className="mt-1 text-sm text-ink3">
                Toca una lámina para ampliarla y leer qué mirar.
              </p>
            </div>
            <a href="#/atlas" className="btn btn-outline btn-sm">
              <ImageIcon size={14} /> Atlas completo
            </a>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {plates.map((p, i) => (
              <article key={p.id} className="card overflow-hidden">
                <button
                  type="button"
                  onClick={() => setZoom(i)}
                  className="plate plate-zoom group relative block aspect-[16/10] w-full"
                  aria-label={`Ampliar: ${p.title}`}
                >
                  <img
                    src={p.image}
                    alt={p.imageAlt ?? p.title}
                    loading="lazy"
                    className="h-full w-full"
                  />
                  <span className="absolute top-2 left-2 rounded-lg border border-line bg-surface/90 px-2 py-0.5 text-[10px] font-bold tracking-wider text-ink2 uppercase backdrop-blur">
                    {p.kind}
                  </span>
                  <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-lg border border-line bg-surface/90 px-2 py-1 text-[11px] font-semibold text-ink2 opacity-0 shadow-sm backdrop-blur transition group-hover:opacity-100">
                    <ZoomIn size={13} /> Ampliar
                  </span>
                </button>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[15px] leading-snug font-semibold text-ink">
                      {p.title}
                    </h3>
                    {p.stain && (
                      <span className="chip shrink-0 text-[10px] font-semibold">
                        {p.stain}
                      </span>
                    )}
                  </div>
                  {p.identify && (
                    <p className="mt-2 text-sm leading-relaxed text-ink2">
                      <span className="font-semibold text-ink">
                        Qué mirar:{" "}
                      </span>
                      {p.identify}
                    </p>
                  )}
                  {p.fn && (
                    <p className="mt-1.5 text-sm leading-relaxed text-ink3">
                      <span className="font-semibold text-ink2">Función: </span>
                      {p.fn}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Conexiones */}
      {corr.length > 0 && (
        <section className="card p-5 sm:p-6" aria-label="Conexiones">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-accentsoft text-accent">
              <GitBranch size={16} />
            </span>
            <h2 className="text-sm font-bold tracking-wide text-ink uppercase">
              Conecta con
            </h2>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {corr.map((c) => {
              const target = UNIT_MAP[c.unitId];
              const cAccent = accentOf(target.systemId);
              return (
                <a
                  key={c.unitId}
                  href={`#/unidad/${target.id}`}
                  className="group inline-flex items-center gap-2.5 rounded-xl border border-line bg-surface2 px-3.5 py-2 text-sm font-semibold text-ink transition hover:border-linestrong hover:bg-surface"
                >
                  <span
                    className="num grid h-6 w-6 place-items-center rounded-lg text-[11px] font-bold"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${cAccent} 16%, transparent)`,
                      color: cAccent,
                    }}
                  >
                    {target.n}
                  </span>
                  <span>{c.label}</span>
                  <span className="text-xs font-normal text-ink3">
                    U{target.n} · {target.short}
                  </span>
                  <ArrowRight
                    size={14}
                    className="text-ink3 transition group-hover:translate-x-0.5 group-hover:text-ink"
                  />
                </a>
              );
            })}
          </div>
        </section>
      )}

      {/* Preguntas abiertas */}
      {unit.open.length > 0 && (
        <section aria-label="Preguntas abiertas">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
            Preguntas abiertas
          </h2>
          <p className="mt-1 text-sm text-ink3">
            Intenta responder en voz alta antes de abrir la respuesta modelo.
          </p>
          <div className="mt-4 space-y-3">
            {unit.open.map((o, i) => (
              <details key={i} className="card group p-4 sm:p-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-3 [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start gap-3 text-[15px] leading-snug font-semibold text-ink">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-accentsoft text-xs font-bold text-accent">
                      {i + 1}
                    </span>
                    {o.q}
                  </span>
                  <ArrowRight
                    size={16}
                    className="mt-1 shrink-0 text-ink3 transition group-open:rotate-90"
                  />
                </summary>
                {o.images && o.images.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {o.images.map((im, k) => (
                      <img
                        key={k}
                        src={im.src}
                        alt={im.alt ?? "Figura"}
                        className="h-32 rounded-lg border border-line object-contain"
                        loading="lazy"
                      />
                    ))}
                  </div>
                )}
                <p className="mt-3 rounded-xl border border-line bg-surface2 p-3.5 text-sm leading-relaxed text-ink2">
                  {o.modelAnswer}
                </p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* Navegación entre unidades */}
      <nav
        className="flex flex-wrap items-stretch justify-between gap-3 border-t border-line pt-6"
        aria-label="Unidades anterior y siguiente"
      >
        {prev ? (
          <a
            href={`#/unidad/${prev.id}`}
            className="card card-link group flex min-w-0 flex-1 items-center gap-3 p-3.5 sm:max-w-[48%]"
          >
            <ArrowLeft
              size={17}
              className="shrink-0 text-ink3 transition group-hover:-translate-x-0.5 group-hover:text-ink"
            />
            <span className="min-w-0">
              <span className="label-xs block">Anterior · U{prev.n}</span>
              <span className="mt-0.5 block truncate text-sm font-semibold text-ink">
                {prev.short}
              </span>
            </span>
          </a>
        ) : (
          <span />
        )}
        {next && (
          <a
            href={`#/unidad/${next.id}`}
            className="card card-link group flex min-w-0 flex-1 items-center justify-end gap-3 p-3.5 text-right sm:max-w-[48%]"
          >
            <span className="min-w-0">
              <span className="label-xs block">Siguiente · U{next.n}</span>
              <span className="mt-0.5 block truncate text-sm font-semibold text-ink">
                {next.short}
              </span>
            </span>
            <ArrowRight
              size={17}
              className="shrink-0 text-ink3 transition group-hover:translate-x-0.5 group-hover:text-ink"
            />
          </a>
        )}
      </nav>

      {zoom !== null && plates[zoom] && (
        <Lightbox
          items={lbItems}
          index={zoom}
          onClose={() => setZoom(null)}
          onIndex={(i) => setZoom(i)}
        />
      )}
    </div>
  );
}
