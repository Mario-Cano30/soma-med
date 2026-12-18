import { useMemo, useState } from "react";
import {
  BookOpen,
  Eraser,
  Image as ImageIcon,
  Layers,
  Search,
  ZoomIn,
} from "lucide-react";
import { Lightbox } from "../components/Lightbox";
import type { LightboxItem } from "../components/Lightbox";
import { ATLAS, ATLAS_EXTRA, SYSTEMS, SYSTEM_MAP, accentOf } from "../data";
import type { AtlasPlate } from "../types";

type Kind = "todas" | AtlasPlate["kind"];
type Source = "todas" | "curso" | "libros";

const KINDS: { id: Kind; label: string }[] = [
  { id: "todas", label: "Todas" },
  { id: "micrografia", label: "Micrografía" },
  { id: "macroscopia", label: "Macroscopía" },
  { id: "esquema", label: "Esquema" },
];

const SOURCES: { id: Source; label: string }[] = [
  { id: "todas", label: "Todo el atlas" },
  { id: "curso", label: "Curso de histología" },
  { id: "libros", label: "Figuras de libros" },
];

function isCurso(p: AtlasPlate): boolean {
  return p.source.startsWith("Curso de histología");
}

function haystack(p: AtlasPlate): string {
  return [p.title, p.caption, p.identify, p.fn, p.source, p.stain, p.kind]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function lightboxItem(p: AtlasPlate): LightboxItem {
  return {
    image: p.image,
    title: p.title,
    meta: [p.kind, p.stain, p.source].filter(Boolean).join(" · "),
    caption:
      [
        p.identify ? `Qué mirar: ${p.identify}` : "",
        p.fn ? `Función: ${p.fn}` : "",
        p.caption ?? "",
      ]
        .filter(Boolean)
        .join(" · ") || undefined,
  };
}

export function Atlas() {
  const [system, setSystem] = useState("todo");
  const [kind, setKind] = useState<Kind>("todas");
  const [source, setSource] = useState<Source>("todas");
  const [query, setQuery] = useState("");
  const [zoom, setZoom] = useState<number | null>(null);

  const systemsWithPlates = useMemo(
    () =>
      SYSTEMS.map((s) => ({
        id: s.id,
        short: s.short,
        emoji: s.emoji,
        accent: accentOf(s.id),
        n: ATLAS.filter((p) => p.systemId === s.id).length,
      })).filter((s) => s.n > 0),
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ATLAS.filter((p) => {
      if (system !== "todo" && p.systemId !== system) return false;
      if (kind !== "todas" && p.kind !== kind) return false;
      if (source === "curso" && !isCurso(p)) return false;
      if (source === "libros" && isCurso(p)) return false;
      if (q && !haystack(p).includes(q)) return false;
      return true;
    });
  }, [system, kind, source, query]);

  const lbItems = useMemo(() => filtered.map(lightboxItem), [filtered]);
  const activeFilters =
    system !== "todo" || kind !== "todas" || source !== "todas" || query !== "";

  function clearFilters() {
    setSystem("todo");
    setKind("todas");
    setSource("todas");
    setQuery("");
  }

  return (
    <div className="space-y-7">
      <header>
        <p className="kicker">Láminas y figuras</p>
        <h1 className="mt-1.5 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Atlas del cuerpo
        </h1>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-ink2">
          Un solo lugar para todas las imágenes:{" "}
          <span className="font-semibold text-ink">{ATLAS.length} láminas</span>
          , de las cuales {ATLAS_EXTRA.length} son figuras extraídas de Ross,
          Moore y Guyton con su pie de figura original, además de las láminas
          del curso de histología. Filtra por sistema, tipo, origen o busca una
          estructura. Toca cualquier imagen para ampliarla.
        </p>
      </header>

      {/* Filtros */}
      <section
        className="card space-y-4 p-4 sm:p-5"
        aria-label="Filtros del atlas"
      >
        {/* Buscador */}
        <div className="relative">
          <Search
            size={16}
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink3"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por título, estructura, capítulo o pie de figura…"
            className="w-full rounded-xl border border-line bg-surface2 py-2.5 pr-4 pl-10 text-sm text-ink placeholder:text-ink3 focus:border-accent focus:ring-2 focus:ring-accentsoft focus:outline-none"
            aria-label="Buscar en el atlas"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="label-xs flex items-center gap-1.5">
              <Layers size={12} /> Sistema
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSystem("todo")}
                aria-pressed={system === "todo"}
                className={`chip ${system === "todo" ? "chip-active" : ""}`}
              >
                Todos · {ATLAS.length}
              </button>
              {systemsWithPlates.map((s) => {
                const active = system === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSystem(s.id)}
                    aria-pressed={active}
                    className="chip"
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
          </div>

          <div className="space-y-4">
            <div>
              <p className="label-xs flex items-center gap-1.5">
                <ImageIcon size={12} /> Tipo de imagen
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {KINDS.map((k) => (
                  <button
                    key={k.id}
                    type="button"
                    onClick={() => setKind(k.id)}
                    aria-pressed={kind === k.id}
                    className={`chip ${kind === k.id ? "chip-active" : ""}`}
                  >
                    {k.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="label-xs flex items-center gap-1.5">
                <BookOpen size={12} /> Origen
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {SOURCES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSource(s.id)}
                    aria-pressed={source === s.id}
                    className={`chip ${source === s.id ? "chip-active" : ""}`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
          <p className="num text-sm text-ink2" aria-live="polite">
            <span className="font-bold text-ink">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "lámina" : "láminas"}
            {activeFilters ? " con los filtros actuales" : " en total"}
          </p>
          {activeFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="btn btn-ghost btn-sm"
            >
              <Eraser size={14} /> Limpiar filtros
            </button>
          )}
        </div>
      </section>

      {/* Rejilla */}
      {filtered.length === 0 ? (
        <div className="card p-10 text-center">
          <p className="text-3xl" aria-hidden="true">
            🔍
          </p>
          <h2 className="mt-3 font-display text-xl font-semibold text-ink">
            Sin láminas con esa combinación
          </h2>
          <p className="mt-1.5 text-sm text-ink2">
            Prueba quitar un filtro o busca otra palabra.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="btn btn-primary mt-4"
          >
            <Eraser size={15} /> Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((p, i) => {
            const accent = accentOf(p.systemId);
            const sys = SYSTEM_MAP[p.systemId];
            return (
              <article
                key={p.id}
                className="card flex flex-col overflow-hidden"
              >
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
                <div className="flex flex-1 flex-col p-3.5">
                  <h2 className="text-sm leading-snug font-semibold text-ink">
                    {p.title}
                  </h2>
                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px]">
                    {sys && (
                      <span className="font-semibold" style={{ color: accent }}>
                        {sys.emoji} {sys.short}
                      </span>
                    )}
                    {p.stain && (
                      <span className="chip px-2 py-0.5 text-[10px]">
                        {p.stain}
                      </span>
                    )}
                  </div>
                  {p.identify && (
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-ink2">
                      {p.identify}
                    </p>
                  )}
                  <p className="mt-auto pt-2.5 text-[11px] leading-snug text-ink3">
                    {p.source}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {zoom !== null && lbItems[zoom] && (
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
