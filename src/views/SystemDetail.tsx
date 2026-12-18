import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  CircleHelp,
  ClipboardList,
  GitBranch,
  Image as ImageIcon,
  Lightbulb,
  ListChecks,
  Microscope,
  Play,
  RefreshCw,
  ScanEye,
  ShieldAlert,
  Stethoscope,
  Target,
  Trophy,
  ZoomIn,
} from "lucide-react";
import { ATLAS, IMAGE_QUESTIONS, SYSTEM_MAP, accentOf, unitsOf } from "../data";
import { systemStats } from "../lib/progress";
import { useStore } from "../lib/store-context";
import type { AtlasPlate, Concept, Subject, SystemModule } from "../types";
import { SUBJECT_MAP } from "../types";
import { Lightbox } from "../components/Lightbox";
import { SystemDiagram } from "../components/diagrams/SystemDiagram";
import { ClinicalCaseView } from "./ClinicalCaseView";
import { CASE_BY_SYSTEM } from "../data/cases";
import type { LightboxItem } from "../components/Lightbox";
import { ProgressBar } from "../components/ProgressBar";
import { Ring } from "../components/Ring";
import { SystemGlyph } from "../components/SystemGlyph";

function plateMeta(p: AtlasPlate): string {
  return [p.kind, p.stain, p.source].filter(Boolean).join(" · ");
}

function plateCaption(p: AtlasPlate): string | undefined {
  return [p.identify, p.fn, p.caption].filter(Boolean).join(" · ") || undefined;
}

function ConceptGroup({
  title,
  subject,
  concepts,
}: {
  title: string;
  subject: Subject;
  concepts: Concept[];
}) {
  if (concepts.length === 0) return null;
  const meta = SUBJECT_MAP[subject];
  return (
    <section>
      <div className="flex items-center gap-2.5">
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: meta.color }}
        />
        <h2
          className="text-xs font-bold tracking-[0.18em] uppercase"
          style={{ color: meta.color }}
        >
          {title}
        </h2>
        <span className="text-xs text-ink3">
          {concepts.length} {concepts.length === 1 ? "concepto" : "conceptos"}
        </span>
      </div>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {concepts.map((c, i) => (
          <article key={`${c.term}-${i}`} className="card p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-base leading-snug font-semibold text-ink">
                {c.term}
              </h3>
              <span
                className="mt-1 h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: meta.color }}
                aria-hidden="true"
              />
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-ink2">
              {c.essential}
            </p>
            {c.detail && (
              <p className="mt-2 text-sm leading-relaxed text-ink3">
                {c.detail}
              </p>
            )}
            {(c.why || c.how || c.trap) && (
              <div className="mt-3 space-y-2 border-t border-line pt-3">
                {c.why && (
                  <div>
                    <p className="label-xs">¿Por qué importa?</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-ink2">
                      {c.why}
                    </p>
                  </div>
                )}
                {c.how && (
                  <div>
                    <p className="label-xs">¿Cómo ocurre?</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-ink2">
                      {c.how}
                    </p>
                  </div>
                )}
                {c.trap && (
                  <p className="fb-warn rounded-xl border px-3 py-2 text-sm leading-relaxed text-ink2">
                    <span className="font-semibold text-warn">Trampa: </span>
                    {c.trap}
                  </p>
                )}
              </div>
            )}
            {c.source && (
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface2 px-2.5 py-1 text-[11px] text-ink3">
                <BookOpen size={11} /> {c.source}
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function GuideBlock({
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

type TabId =
  | "guia"
  | "conceptos"
  | "fisiologia"
  | "clinica"
  | "caso"
  | "unidades"
  | "atlas"
  | "practicar";

function SystemDetailInner({ sys }: { sys: SystemModule }) {
  const { progress, visitSystem } = useStore();
  const [tab, setTab] = useState<TabId>("guia");
  const [zoom, setZoom] = useState<number | null>(null);
  const accent = accentOf(sys.id);
  const st = systemStats(progress, sys);
  const conceptCount =
    sys.anatomia.length + sys.histologia.length + sys.fisiologia.length;
  const units = unitsOf(sys.id);
  const plates = useMemo(
    () => ATLAS.filter((p) => p.systemId === sys.id),
    [sys.id],
  );
  const lbItems: LightboxItem[] = useMemo(
    () =>
      plates.map((p) => ({
        image: p.image,
        title: p.title,
        meta: plateMeta(p),
        caption: plateCaption(p),
      })),
    [plates],
  );
  const imageQs = useMemo(
    () =>
      IMAGE_QUESTIONS.filter(
        (q) => q.unitId && units.some((u) => u.id === q.unitId),
      ),
    [units],
  );

  useEffect(() => {
    visitSystem(sys.id);
  }, [sys.id, visitSystem]);

  const tabs: { id: TabId; label: string; icon: ReactNode; count?: number }[] =
    [
      { id: "guia", label: "Guía", icon: <Lightbulb size={14} /> },
      {
        id: "conceptos",
        label: "Conceptos",
        icon: <BookOpen size={14} />,
        count: conceptCount,
      },
      { id: "fisiologia", label: "Fisiología", icon: <Brain size={14} /> },
      {
        id: "clinica",
        label: "Clínica",
        icon: <Stethoscope size={14} />,
        count: sys.clinical.length,
      },
      ...(CASE_BY_SYSTEM[sys.id]
        ? [
            {
              id: "caso" as TabId,
              label: "Caso clínico",
              icon: <ClipboardList size={14} />,
            },
          ]
        : []),
      ...(units.length > 0
        ? [
            {
              id: "unidades" as TabId,
              label: "Unidades",
              icon: <Microscope size={14} />,
              count: units.length,
            },
          ]
        : []),
      ...(plates.length > 0
        ? [
            {
              id: "atlas" as TabId,
              label: "Atlas",
              icon: <ImageIcon size={14} />,
              count: plates.length,
            },
          ]
        : []),
      { id: "practicar", label: "Practicar", icon: <Play size={14} /> },
    ];

  return (
    <div className="space-y-7">
      <a
        href="#/sistemas"
        className="inline-flex items-center gap-1.5 text-sm text-ink2 transition hover:text-ink"
      >
        <ArrowLeft size={16} /> Todos los sistemas
      </a>

      {/* Encabezado */}
      <header className="flex flex-wrap items-start justify-between gap-5">
        <div className="flex min-w-0 items-start gap-4">
          <SystemGlyph emoji={sys.emoji} accent={accent} size="xl" />
          <div className="min-w-0">
            <p
              className="text-[11px] font-bold tracking-[0.18em] uppercase"
              style={{ color: accent }}
            >
              Sistema
            </p>
            <h1 className="mt-1 font-display text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-4xl">
              {sys.name}
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink2">
              {sys.tagline}
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <span className="chip font-semibold">
                <BookOpen size={13} className="text-ink3" /> {conceptCount}{" "}
                conceptos
              </span>
              <span className="chip font-semibold">
                <ListChecks size={13} className="text-ink3" />{" "}
                {sys.questions.length} preguntas
              </span>
              <span className="chip font-semibold">
                <RefreshCw size={13} className="text-ink3" />{" "}
                {sys.flashcards.length} tarjetas
              </span>
              {units.length > 0 && (
                <span className="chip font-semibold">
                  <Microscope size={13} className="text-ink3" /> {units.length}{" "}
                  {units.length === 1 ? "unidad" : "unidades"}
                </span>
              )}
              {plates.length > 0 && (
                <span className="chip font-semibold">
                  <ImageIcon size={13} className="text-ink3" /> {plates.length}{" "}
                  {plates.length === 1 ? "lámina" : "láminas"}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface px-4 py-3">
          <Ring
            value={st.mastery}
            size={64}
            stroke={6}
            color={accent}
            ariaLabel={`Dominio ${Math.round(st.mastery * 100)}%`}
          >
            <span className="num text-sm font-bold text-ink">
              {Math.round(st.mastery * 100)}%
            </span>
          </Ring>
          <div>
            <p className="label-xs">Tu dominio</p>
            <p className="num mt-0.5 text-sm text-ink2">
              {st.mastered} de {st.totalQuestions} preguntas
            </p>
            <p className="num text-xs text-ink3">
              {st.attempts > 0
                ? `Precisión ${Math.round(st.accuracy * 100)}% · ${st.attempts} intentos`
                : "Aún sin intentos"}
            </p>
          </div>
        </div>
      </header>

      {/* Pestañas */}
      <div
        role="tablist"
        aria-label="Secciones del sistema"
        className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto rounded-2xl border border-line bg-surface2 p-1"
      >
        {tabs.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className="tab-btn shrink-0 justify-center whitespace-nowrap"
              data-active={active}
            >
              {t.icon}
              {t.label}
              {t.count !== undefined && t.count > 0 && (
                <span
                  className={`num text-[11px] font-bold ${active ? "text-accent" : "text-ink3"}`}
                >
                  {t.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* GUÍA */}
      {tab === "guia" && (
        <div className="animate-fade-up space-y-6">
          <section
            className="card p-4 sm:p-5"
            aria-label={`Diagrama: ${sys.name}`}
          >
            <SystemDiagram
              systemId={sys.id}
              className="mx-auto w-full max-w-2xl"
            />
            <p className="mt-2 text-center text-xs text-ink3">
              Esquema del sistema · {sys.short}
            </p>
          </section>

          {sys.guide ? (
            <>
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
                  {sys.guide.title ?? `Guía de estudio: ${sys.short}`}
                </h2>
                <p className="mt-1 text-sm text-ink3">
                  Qué es, por qué importa, cómo funciona y en qué te pueden
                  atrapar.
                </p>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <GuideBlock
                  icon={<CircleHelp size={15} />}
                  label="¿Qué es?"
                  text={sys.guide.what}
                  accent={accent}
                />
                <GuideBlock
                  icon={<Lightbulb size={15} />}
                  label="¿Por qué importa?"
                  text={sys.guide.why}
                  accent={accent}
                />
                <GuideBlock
                  icon={<GitBranch size={15} />}
                  label="¿Cómo funciona?"
                  text={sys.guide.how}
                  accent={accent}
                />
                <GuideBlock
                  icon={<ShieldAlert size={15} />}
                  label="Trampas de examen"
                  text={sys.guide.traps}
                  accent={accent}
                  tone="warn"
                />
                {sys.guide.keyRule && (
                  <GuideBlock
                    icon={<Target size={15} />}
                    label="Regla clave"
                    text={sys.guide.keyRule}
                    accent={accent}
                    tone="key"
                  />
                )}
                {sys.guide.clinical && (
                  <GuideBlock
                    icon={<Stethoscope size={15} />}
                    label="Conexión clínica"
                    text={sys.guide.clinical}
                    accent={accent}
                  />
                )}
              </div>
            </>
          ) : (
            <div className="card p-6 text-center">
              <p className="text-3xl" aria-hidden="true">
                📖
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold text-ink">
                La guía de este sistema se está escribiendo
              </h2>
              <p className="mt-1.5 text-sm text-ink2">
                Mientras tanto, entra a Conceptos para leer los esenciales de
                anatomía, histología y fisiología con su fuente.
              </p>
              <button
                type="button"
                onClick={() => setTab("conceptos")}
                className="btn btn-primary mt-4"
              >
                Ver conceptos <ArrowRight size={15} />
              </button>
            </div>
          )}

          {sys.mnemonics && sys.mnemonics.length > 0 && (
            <section aria-label="Mnemotecnias del sistema">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
                Mnemotecnias
              </h2>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                {sys.mnemonics.map((m) => (
                  <article key={m.title} className="card p-4 sm:p-5">
                    <h3 className="text-sm font-semibold text-ink">
                      {m.title}
                    </h3>
                    <p className="mt-2.5 rounded-xl border border-line bg-surface2 px-3.5 py-2.5 font-mono text-sm font-semibold tracking-wide text-accent">
                      {m.code}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink2">
                      {m.detail}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {sys.physiology && (
            <section className="card p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-accentsoft text-accent">
                  <Brain size={16} />
                </span>
                <h2 className="text-sm font-bold tracking-wide text-ink uppercase">
                  Fisiología integradora
                </h2>
              </div>
              <div className="mt-3 space-y-2.5">
                {sys.physiology.split(/\n\n+/).map((p, i) => (
                  <p key={i} className="text-[15px] leading-relaxed text-ink2">
                    {p}
                  </p>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setTab("fisiologia")}
                className="btn btn-outline btn-sm mt-4"
              >
                Ver fisiología completa <ArrowRight size={14} />
              </button>
            </section>
          )}
        </div>
      )}

      {/* CONCEPTOS */}
      {tab === "conceptos" && (
        <div className="animate-fade-up space-y-8">
          <ConceptGroup
            title="Anatomía"
            subject="anatomia"
            concepts={sys.anatomia}
          />
          <ConceptGroup
            title="Histología"
            subject="histologia"
            concepts={sys.histologia}
          />
          <ConceptGroup
            title="Fisiología"
            subject="fisiologia"
            concepts={sys.fisiologia}
          />
        </div>
      )}

      {/* FISIOLOGÍA */}
      {tab === "fisiologia" && (
        <div className="animate-fade-up space-y-8">
          {sys.physiology ? (
            <article
              className="card overflow-hidden p-5 sm:p-8"
              style={{
                backgroundImage: `linear-gradient(135deg, color-mix(in srgb, ${accent} 9%, transparent), transparent 55%)`,
              }}
            >
              <p className="kicker">Estilo Guyton · integración</p>
              <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Fisiología de {sys.short.toLowerCase()}
              </h2>
              <div className="mt-4 space-y-3">
                {sys.physiology.split(/\n\n+/).map((p, i) => (
                  <p
                    key={i}
                    className="text-[15px] leading-relaxed text-ink2 sm:text-base"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </article>
          ) : (
            <p className="card p-5 text-sm text-ink2">
              Este sistema aún no tiene un resumen integrador; los conceptos de
              fisiología están abajo.
            </p>
          )}
          <ConceptGroup
            title="Conceptos de fisiología"
            subject="fisiologia"
            concepts={sys.fisiologia}
          />
        </div>
      )}

      {/* CLÍNICA */}
      {tab === "clinica" && (
        <div className="animate-fade-up space-y-4">
          <p className="text-sm leading-relaxed text-ink2">
            Perlas clínicas cortas para conectar la teoría con la práctica.
            Contrasta siempre con tu libro de referencia.
          </p>
          <div className="space-y-3">
            {sys.clinical.map((pearl, i) => (
              <div
                key={i}
                className="fb-warn flex items-start gap-3.5 rounded-2xl border p-4 sm:p-5"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-warnsoft text-warn">
                  <Stethoscope size={17} />
                </span>
                <p className="text-sm leading-relaxed text-ink sm:text-[15px]">
                  {pearl}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CASO CLÍNICO */}
      {tab === "caso" && (
        <div className="animate-fade-up">
          <ClinicalCaseView systemId={sys.id} />
        </div>
      )}

      {/* UNIDADES */}
      {tab === "unidades" && (
        <div className="animate-fade-up grid gap-3 sm:grid-cols-2">
          {units.map((u) => (
            <a
              key={u.id}
              href={`#/unidad/${u.id}`}
              className="card card-link group flex items-start gap-3.5 p-4"
            >
              <span
                className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-xl"
                style={{
                  backgroundColor: `color-mix(in srgb, ${accent} 13%, transparent)`,
                  boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${accent} 30%, transparent)`,
                }}
                aria-hidden="true"
              >
                {u.emoji}
                <span
                  className="num absolute -top-1.5 -left-1.5 grid h-5 min-w-5 place-items-center rounded-full px-1 text-[10px] font-bold text-accentink"
                  style={{ backgroundColor: accent }}
                >
                  {u.n}
                </span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] leading-snug font-semibold text-ink">
                  {u.short}
                </span>
                <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-ink3">
                  {u.title}
                </span>
                <span className="num mt-2 block text-[11px] text-ink3">
                  {u.questions.length} preguntas · {u.flashcards.length}{" "}
                  tarjetas · {u.atlas.length} láminas
                </span>
              </span>
              <ArrowRight
                size={16}
                className="mt-1 shrink-0 text-ink3 transition group-hover:translate-x-0.5 group-hover:text-ink"
              />
            </a>
          ))}
        </div>
      )}

      {/* ATLAS */}
      {tab === "atlas" && (
        <div className="animate-fade-up">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {plates.map((p, i) => (
              <article key={p.id} className="card overflow-hidden">
                <button
                  type="button"
                  onClick={() => setZoom(i)}
                  className="plate plate-zoom group relative block aspect-[4/3] w-full"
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
                  <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-lg border border-line bg-surface/90 px-2 py-1 text-[11px] font-semibold text-ink2 shadow-sm backdrop-blur transition group-hover:text-ink">
                    <ZoomIn size={13} /> Ampliar
                  </span>
                </button>
                <div className="p-3.5">
                  <h3 className="text-sm leading-snug font-semibold text-ink">
                    {p.title}
                  </h3>
                  {p.identify && (
                    <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-ink2">
                      {p.identify}
                    </p>
                  )}
                  <p className="mt-2 text-[11px] leading-snug text-ink3">
                    {p.source}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* PRACTICAR */}
      {tab === "practicar" && (
        <div className="animate-fade-up grid gap-4 md:grid-cols-2">
          <div
            className="card flex flex-col p-5 sm:p-6"
            style={{
              backgroundImage: `linear-gradient(135deg, color-mix(in srgb, ${accent} 10%, transparent), transparent 65%)`,
            }}
          >
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accentsoft text-accent">
              <ListChecks size={20} />
            </span>
            <h2 className="mt-4 text-lg font-semibold text-ink">
              Quiz del sistema
            </h2>
            <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink2">
              {sys.questions.length} preguntas de opción múltiple con
              explicación en capas y fuente (base + unidades del curso). Cada
              acierto suma XP y cuenta para tu dominio.
            </p>
            <p className="num mt-3 text-xs text-ink3">
              {st.attempted}/{st.totalQuestions} preguntas ya practicadas ·{" "}
              {st.attempts} intentos · precisión{" "}
              {st.attempts > 0 ? `${Math.round(st.accuracy * 100)}%` : "—"}
            </p>
            <a href={`#/quiz/${sys.id}`} className="btn btn-primary mt-5 w-fit">
              Empezar quiz <ArrowRight size={15} />
            </a>
          </div>

          <div className="card flex flex-col p-5 sm:p-6">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accentsoft text-accent">
              <RefreshCw size={20} />
            </span>
            <h2 className="mt-4 text-lg font-semibold text-ink">
              Tarjetas de repaso
            </h2>
            <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink2">
              Repaso espaciado (SM-2): las tarjetas vuelven justo cuando estás a
              punto de olvidarlas. {st.dueCards} por repasar hoy · {st.newCards}{" "}
              nuevas.
            </p>
            <p className="num mt-3 text-xs text-ink3">
              {sys.flashcards.length} tarjetas en este sistema
            </p>
            <a
              href={`#/repaso/${sys.id}`}
              className="btn btn-outline mt-5 w-fit"
            >
              Repasar tarjetas <ArrowRight size={15} />
            </a>
          </div>

          {imageQs.length > 0 && (
            <div className="card flex flex-col p-5 sm:p-6">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accentsoft text-accent">
                <ScanEye size={20} />
              </span>
              <h2 className="mt-4 text-lg font-semibold text-ink">
                Identificación con imagen
              </h2>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink2">
                {imageQs.length} preguntas con microfotografía o esquema de este
                sistema. Reconoce la estructura en 15 segundos.
              </p>
              <a href="#/identificacion" className="btn btn-outline mt-5 w-fit">
                Ir a identificación <ArrowRight size={15} />
              </a>
            </div>
          )}

          {CASE_BY_SYSTEM[sys.id] && (
            <div className="card flex flex-col p-5 sm:p-6">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accentsoft text-accent">
                <ClipboardList size={20} />
              </span>
              <h2 className="mt-4 text-lg font-semibold text-ink">
                Caso clínico de {sys.short.toLowerCase()}
              </h2>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink2">
                {CASE_BY_SYSTEM[sys.id].title}: una viñeta con signos vitales y
                hallazgos para razonar en 3 pasos, con el desenlace explicado.
              </p>
              <button
                type="button"
                onClick={() => setTab("caso")}
                className="btn btn-outline mt-5 w-fit"
              >
                Resolver el caso <ArrowRight size={15} />
              </button>
            </div>
          )}

          <div className="card flex flex-col p-5 sm:p-6">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-warnsoft text-warn">
              <Trophy size={20} />
            </span>
            <h2 className="mt-4 text-lg font-semibold text-ink">
              Simulacro de {sys.short.toLowerCase()}
            </h2>
            <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink2">
              Un examen cronometrado solo de este sistema, sin pistas hasta el
              final. Queda en tu historial de exámenes.
            </p>
            <a href="#/simulacro" className="btn btn-outline mt-5 w-fit">
              Configurar simulacro <ArrowRight size={15} />
            </a>
          </div>

          <div className="card p-5 md:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-ink">
                  Dominio en {sys.short}
                </p>
                <p className="text-xs text-ink3">
                  Preguntas con al menos una respuesta correcta
                </p>
              </div>
              <ProgressBar
                value={st.mastery}
                color={accent}
                className="w-full max-w-xs"
                label={`Dominio de ${sys.name}`}
              />
            </div>
          </div>
        </div>
      )}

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

export function SystemDetail({ id }: { id: string }) {
  const sys = SYSTEM_MAP[id];
  if (!sys) {
    return (
      <div className="card mx-auto max-w-md p-8 text-center">
        <p className="text-4xl" aria-hidden="true">
          🔎
        </p>
        <h1 className="mt-3 font-display text-2xl font-semibold text-ink">
          No encontramos ese sistema
        </h1>
        <p className="mt-2 text-sm text-ink2">
          El enlace puede estar mal escrito. Vuelve al mapa del cuerpo y elige
          uno.
        </p>
        <a href="#/sistemas" className="btn btn-primary mt-5">
          Ver sistemas <ArrowRight size={15} />
        </a>
      </div>
    );
  }
  return <SystemDetailInner key={sys.id} sys={sys} />;
}
