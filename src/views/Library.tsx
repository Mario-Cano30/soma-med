import {
  BookMarked,
  BookOpen,
  ChevronDown,
  FileText,
  Info,
  Layers,
  ListChecks,
  Microscope,
  Target,
} from "lucide-react";
import { SYSTEM_COUNTS } from "../data";
import { BOOKS } from "../data/books";

const BOOK_COLOR: Record<string, string> = {
  ross: "var(--subj-histologia)",
  moore: "var(--subj-anatomia)",
  nielsen: "var(--subj-fisiologia)",
  guyton: "var(--gold)",
};

const PDF_FILES = [
  "Ross Histologia Texto y Atlas 8e.pdf",
  "Moore Anatomia con Orientacion Clinica 9 ed.pdf",
  "Atlas de Anatomia Humana - Mark Nielsen.pdf",
  "TRATADO DE FISIOLOGIA MEDICA - 12 EDICION - Guyton y Hall - Elsevier (1)-1-532.pdf",
  "TRATADO DE FISIOLOGIA MEDICA - 12 EDICION - Guyton y Hall - Elsevier (1)-532-798.pdf",
  "TRATADO DE FISIOLOGIA MEDICA - 12 EDICION - Guyton y Hall - Elsevier (1)-798-1064.pdf",
];

const STEPS = [
  {
    icon: <BookOpen size={18} />,
    title: "1 · Explora",
    text: "Entra a un sistema o toca un punto del mapa corporal. Lee la guía (qué, por qué, cómo y trampas), los conceptos de anatomía, histología y fisiología, y la fisiología integradora estilo Guyton.",
  },
  {
    icon: <Target size={18} />,
    title: "2 · Practica",
    text: "Responde quizzes con explicación en capas, simulacros cronometrados, identificación rápida con imágenes y repaso espaciado SM-2. Cada respuesta suma XP y alimenta tu racha.",
  },
  {
    icon: <ListChecks size={18} />,
    title: "3 · Mide",
    text: "Revisa tu dominio por sistema, tu precisión por materia, tu racha, tu meta diaria y tu historial de exámenes. Los errores quedan a la vista para saber qué volver a estudiar.",
  },
];

export function Library() {
  return (
    <div className="space-y-8">
      <header>
        <p className="kicker">Fuentes y método</p>
        <h1 className="mt-1.5 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Biblioteca
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink2">
          SOMA destila lo esencial de cuatro textos de referencia y te dice
          exactamente a qué capítulo ir para profundizar. El contenido es un
          resumen de estudio: tu PDF manda.
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          <span className="chip font-semibold">
            <Layers size={13} className="text-accent" /> {SYSTEM_COUNTS.systems}{" "}
            sistemas
          </span>
          <span className="chip font-semibold">
            <BookOpen size={13} className="text-accent" />{" "}
            {SYSTEM_COUNTS.concepts} conceptos
          </span>
          <span className="chip font-semibold">
            <ListChecks size={13} className="text-accent" />{" "}
            {SYSTEM_COUNTS.questions} preguntas
          </span>
          <span className="chip font-semibold">
            <Microscope size={13} className="text-accent" />{" "}
            {SYSTEM_COUNTS.units} unidades
          </span>
          <span className="chip font-semibold">
            <BookMarked size={13} className="text-accent" />{" "}
            {SYSTEM_COUNTS.atlas} láminas
          </span>
        </div>
      </header>

      {/* Cómo usar */}
      <section aria-label="Cómo usar SOMA">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
          Cómo usar SOMA
        </h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.title} className="card p-5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-accentsoft text-accent">
                {s.icon}
              </span>
              <h3 className="mt-3.5 text-sm font-bold tracking-wide text-ink">
                {s.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink2">
                {s.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Libros */}
      <section aria-label="Libros fuente">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
              Tus libros fuente
            </h2>
            <p className="mt-1 text-sm text-ink3">
              Índices extraídos de los PDFs que tienes en{" "}
              <code className="rounded bg-surface2 px-1.5 py-0.5 text-[11px] text-ink2">
                C:\OPENCODE\libros
              </code>
              .
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {BOOKS.map((book) => {
            const color = BOOK_COLOR[book.id] ?? "var(--accent)";
            return (
              <article key={book.id} className="card flex flex-col p-5">
                <div className="flex items-start gap-3.5">
                  <span
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${color} 13%, transparent)`,
                      color,
                      boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${color} 30%, transparent)`,
                    }}
                  >
                    <BookMarked size={20} />
                  </span>
                  <div className="min-w-0">
                    <p
                      className="text-[11px] font-bold tracking-[0.16em] uppercase"
                      style={{ color }}
                    >
                      {book.short} · {book.edition}
                    </p>
                    <h3 className="mt-0.5 text-base leading-snug font-semibold text-ink">
                      {book.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-ink3">{book.author}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink2">
                  {book.role}
                </p>

                <details className="group mt-4 rounded-xl border border-line bg-surface2">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-2.5 text-sm font-semibold text-ink2 transition hover:text-ink [&::-webkit-details-marker]:hidden">
                    <span className="inline-flex items-center gap-2">
                      <ListChecks size={15} className="text-ink3" /> Ver índice
                      · {book.chaptersLabel}
                    </span>
                    <ChevronDown
                      size={16}
                      className="text-ink3 transition group-open:rotate-180"
                    />
                  </summary>
                  <ol className="max-h-80 space-y-0.5 overflow-y-auto px-2 pb-2.5">
                    {book.chapters.map((c) => (
                      <li
                        key={c.n}
                        className="flex items-start gap-2.5 rounded-lg px-2 py-1.5 text-sm hover:bg-surface"
                      >
                        <span
                          className="num mt-0.5 grid h-6 min-w-7 shrink-0 place-items-center rounded-md px-1 text-[11px] font-bold"
                          style={{
                            backgroundColor: `color-mix(in srgb, ${color} 14%, transparent)`,
                            color,
                          }}
                        >
                          {c.n}
                        </span>
                        <span className="flex-1 leading-snug text-ink2">
                          {c.title}
                        </span>
                        {c.page && (
                          <span className="num shrink-0 text-xs text-ink3">
                            p. {c.page}
                          </span>
                        )}
                      </li>
                    ))}
                  </ol>
                </details>
              </article>
            );
          })}
        </div>
      </section>

      {/* PDFs locales */}
      <section className="card p-5 sm:p-6">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-accentsoft text-accent">
            <FileText size={17} />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-ink">
              PDFs en tu computadora
            </h2>
            <p className="text-xs text-ink3">
              No se incluyen en la app (pesan ~700 MB); viven en tu carpeta
              local:
            </p>
          </div>
        </div>
        <p className="mt-3 font-mono text-xs text-accent">
          C:\OPENCODE\libros\
        </p>
        <ul className="mt-2 space-y-1.5">
          {PDF_FILES.map((f) => (
            <li
              key={f}
              className="flex items-start gap-2 rounded-lg bg-surface2 px-3 py-2 text-xs leading-relaxed text-ink2"
            >
              <BookOpen size={13} className="mt-0.5 shrink-0 text-ink3" />
              <span className="break-all">{f}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Aviso */}
      <section className="fb-warn flex items-start gap-3 rounded-2xl border p-5">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-warnsoft text-warn">
          <Info size={17} />
        </span>
        <div>
          <h2 className="text-sm font-semibold text-warn">Aviso de estudio</h2>
          <p className="mt-1 text-sm leading-relaxed text-ink2">
            SOMA es material educativo de repaso elaborado a partir de Ross
            (Histología, 8.ª ed.), Moore (Anatomía con orientación clínica, 9.ª
            ed.), Nielsen (Atlas de anatomía humana) y Guyton y Hall (Fisiología
            médica, 12.ª ed.). Las figuras del atlas provienen de tus propios
            PDFs y conservan su pie de figura original. Los resúmenes
            simplifican con fines de estudio y pueden contener imprecisiones:
            contrasta siempre con la fuente original y no lo uses como criterio
            clínico.
          </p>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-center gap-2 pb-2 text-xs text-ink3">
        <Microscope size={14} /> SOMA · Atlas vivo del cuerpo humano · v0.2 ·
        hecho para estudiar sin conexión
      </div>
    </div>
  );
}
