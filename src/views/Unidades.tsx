import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Brain,
  GitBranch,
  GraduationCap,
  Lightbulb,
  ListChecks,
  Microscope,
  Table2,
} from "lucide-react";
import { SYSTEM_MAP, accentOf } from "../data";
import {
  COMPARE_TABLES,
  CORRELATION_CHAINS,
  MNEMONICS,
  STUDY_PATH,
  UNIT_MAP,
  UNITS,
} from "../data/unidades";

const TABS = [
  { id: "unidades", label: "Unidades", icon: Microscope },
  { id: "ruta", label: "Ruta de estudio", icon: GraduationCap },
  { id: "conexiones", label: "Conexiones", icon: GitBranch },
  { id: "mnemotecnia", label: "Mnemotecnia", icon: Lightbulb },
  { id: "tablas", label: "Tablas", icon: Table2 },
] as const;

type TabId = (typeof TABS)[number]["id"];

const TOTALS = {
  questions: UNITS.reduce((n, u) => n + u.questions.length, 0),
  flashcards: UNITS.reduce((n, u) => n + u.flashcards.length, 0),
  atlas: UNITS.reduce((n, u) => n + u.atlas.length, 0),
};

function unitHref(id: string): string {
  return `#/unidad/${id}`;
}

export function Unidades() {
  const [tab, setTab] = useState<TabId>("unidades");

  return (
    <div className="space-y-7">
      <header>
        <p className="kicker">Curso · Biología Celular y Tisular</p>
        <h1 className="mt-1.5 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          {UNITS.length} unidades, del citosol al tubo digestivo
        </h1>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-ink2">
          Cada unidad trae su guía (qué, por qué, cómo y trampas), un resumen en
          simple, fisiología, atlas con microfotografías reales, preguntas con
          explicación en tres capas y tarjetas de repaso. Todo enlazado al
          sistema del cuerpo al que pertenece.
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          <span className="chip font-semibold">
            <Microscope size={13} className="text-accent" /> {UNITS.length}{" "}
            unidades
          </span>
          <span className="chip font-semibold">
            <ListChecks size={13} className="text-accent" /> {TOTALS.questions}{" "}
            preguntas
          </span>
          <span className="chip font-semibold">
            <BookOpen size={13} className="text-accent" /> {TOTALS.atlas}{" "}
            láminas
          </span>
          <span className="chip font-semibold">
            <Brain size={13} className="text-accent" /> {TOTALS.flashcards}{" "}
            tarjetas
          </span>
        </div>
      </header>

      {/* Pestañas */}
      <div
        role="tablist"
        aria-label="Secciones del curso"
        className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto rounded-2xl border border-line bg-surface2 p-1"
      >
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className="tab-btn flex-1 justify-center sm:flex-none"
              data-active={active}
            >
              <Icon size={15} /> {t.label}
            </button>
          );
        })}
      </div>

      {tab === "unidades" && (
        <div className="animate-fade-up grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {UNITS.map((u) => {
            const accent = accentOf(u.systemId);
            const sys = SYSTEM_MAP[u.systemId];
            return (
              <a
                key={u.id}
                href={unitHref(u.id)}
                className="card card-link group flex flex-col p-4"
              >
                <div className="flex items-start gap-3">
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
                  <div className="min-w-0 flex-1">
                    <h2 className="text-[15px] leading-snug font-semibold text-ink">
                      {u.short}
                    </h2>
                    <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-ink3">
                      {u.title}
                    </p>
                  </div>
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-4 text-[11px] text-ink3">
                  {sys && (
                    <span
                      className="inline-flex items-center gap-1 font-semibold"
                      style={{ color: accent }}
                    >
                      {sys.emoji} {sys.short}
                    </span>
                  )}
                  <span className="num">{u.questions.length} preg.</span>
                  <span className="num">{u.flashcards.length} tarj.</span>
                  <span className="num">{u.atlas.length} láminas</span>
                  <ArrowRight
                    size={14}
                    className="ml-auto text-ink3 transition group-hover:translate-x-0.5 group-hover:text-ink"
                  />
                </div>
              </a>
            );
          })}
        </div>
      )}

      {tab === "ruta" && (
        <div className="animate-fade-up space-y-4">
          <p className="max-w-2xl text-sm leading-relaxed text-ink2">
            El orden sugerido del curso: cada nivel se apoya en el anterior. Si
            tienes poco tiempo, sigue la ruta de arriba hacia abajo.
          </p>
          {STUDY_PATH.map((level, i) => (
            <section key={level.name} className="card p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <span
                  className="num grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-accent font-display text-lg font-bold text-accentink"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-xl leading-snug font-semibold text-ink">
                    {level.name}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink2">
                    {level.why}
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {level.units.map((id) => {
                      const u = UNIT_MAP[id];
                      if (!u) return null;
                      const accent = accentOf(u.systemId);
                      return (
                        <a
                          key={id}
                          href={unitHref(id)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface2 px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-linestrong hover:bg-surface"
                        >
                          <span
                            className="num grid h-5 w-5 place-items-center rounded-md text-[10px] font-bold"
                            style={{
                              backgroundColor: `color-mix(in srgb, ${accent} 16%, transparent)`,
                              color: accent,
                            }}
                          >
                            {u.n}
                          </span>
                          {u.short}
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      )}

      {tab === "conexiones" && (
        <div className="animate-fade-up space-y-4">
          <p className="max-w-2xl text-sm leading-relaxed text-ink2">
            El cuerpo no estudia por asignaturas. Estas cadenas muestran cómo un
            concepto de una unidad explica otra y otra hasta llegar a la
            clínica.
          </p>
          {CORRELATION_CHAINS.map((chain, ci) => (
            <section key={chain.title} className="card p-5 sm:p-6">
              <p className="kicker">Cadena {ci + 1}</p>
              <h2 className="mt-1 font-display text-xl leading-snug font-semibold text-ink">
                {chain.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink2">
                {chain.subtitle}
              </p>
              <ol className="mt-4 space-y-2.5">
                {chain.steps.map((st, i) => (
                  <li key={`${st.unitId}-${i}`} className="flex gap-3">
                    <span className="flex flex-col items-center">
                      <span className="num grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accentsoft text-xs font-bold text-accent">
                        {i + 1}
                      </span>
                      {i < chain.steps.length - 1 && (
                        <span
                          className="mt-1 w-px flex-1 bg-line"
                          aria-hidden="true"
                        />
                      )}
                    </span>
                    <div className="min-w-0 flex-1 pb-1">
                      <a
                        href={unitHref(st.unitId)}
                        className="text-sm font-semibold text-ink hover:underline"
                      >
                        {st.name}
                        <ArrowRight
                          size={13}
                          className="ml-1 inline text-ink3"
                        />
                      </a>
                      <p className="mt-0.5 text-sm leading-relaxed text-ink2">
                        {st.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      )}

      {tab === "mnemotecnia" && (
        <div className="animate-fade-up grid gap-3 sm:grid-cols-2">
          {MNEMONICS.map((m) => {
            const unit = m.unitId ? UNIT_MAP[m.unitId] : undefined;
            return (
              <article key={m.title} className="card p-5">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-sm font-semibold text-ink">{m.title}</h2>
                  {unit && (
                    <a
                      href={unitHref(unit.id)}
                      className="shrink-0 text-[11px] font-semibold text-accent hover:underline"
                    >
                      U{unit.n} · {unit.short}
                    </a>
                  )}
                </div>
                <p className="mt-2.5 rounded-xl border border-line bg-surface2 px-3.5 py-2.5 font-mono text-sm font-semibold tracking-wide text-accent">
                  {m.code}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-ink2">
                  {m.detail}
                </p>
              </article>
            );
          })}
        </div>
      )}

      {tab === "tablas" && (
        <div className="animate-fade-up space-y-4">
          {COMPARE_TABLES.map((t) => (
            <section key={t.id} className="card overflow-hidden">
              <div className="flex items-center gap-2.5 border-b border-line px-4 py-3 sm:px-5">
                <Table2 size={16} className="text-accent" />
                <h2 className="text-sm font-semibold text-ink">{t.label}</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-surface2">
                      {t.headers.map((h) => (
                        <th
                          key={h}
                          scope="col"
                          className="px-4 py-2.5 text-[11px] font-bold tracking-wider text-ink3 uppercase"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {t.rows.map((row, ri) => (
                      <tr key={ri} className="border-t border-line align-top">
                        {row.map((cell, ci2) => (
                          <td
                            key={ci2}
                            className={`px-4 py-2.5 leading-relaxed ${
                              ci2 === 0 ? "font-semibold text-ink" : "text-ink2"
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
