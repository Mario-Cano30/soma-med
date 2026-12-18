import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import {
  ALL_FLASHCARDS,
  ALL_QUESTIONS,
  ATLAS,
  FLASHCARD_SYSTEM,
  QUESTION_SYSTEM,
  SYSTEM_MAP,
  SYSTEMS,
} from "../data";
import { CASES } from "../data/cases";
import { UNITS } from "../data/unidades";

interface PaletteItem {
  key: string;
  group: string;
  title: string;
  sub: string;
  href: string;
  blob: string;
}

function norm(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

const INDEX: PaletteItem[] = [
  ...SYSTEMS.map((s) => ({
    key: `sys-${s.id}`,
    group: "Sistemas",
    title: s.name,
    sub: s.tagline,
    href: `#/sistema/${s.id}`,
    blob: norm(`${s.name} ${s.short} ${s.tagline}`),
  })),
  ...UNITS.map((u) => ({
    key: `unit-${u.id}`,
    group: "Unidades",
    title: `Unidad ${u.n}: ${u.short}`,
    sub: `${u.title} · ${SYSTEM_MAP[u.systemId]?.short ?? ""}`,
    href: `#/unidad/${u.id}`,
    blob: norm(`${u.n} ${u.title} ${u.short} ${u.knowledge.what}`),
  })),
  ...CASES.map((c) => ({
    key: `case-${c.id}`,
    group: "Casos clínicos",
    title: c.title,
    sub: `Caso integrador · ${SYSTEM_MAP[c.systemId]?.short ?? ""}`,
    href: `#/sistema/${c.systemId}`,
    blob: norm(`${c.title} ${c.vignette} ${c.closure}`),
  })),
  ...ALL_QUESTIONS.map((q) => {
    const sid = QUESTION_SYSTEM[q.id];
    return {
      key: `q-${q.id}`,
      group: "Preguntas",
      title: q.q,
      sub: `${SYSTEM_MAP[sid ?? ""]?.short ?? "SOMA"} · ${q.subject}`,
      href: q.unitId
        ? `#/quiz/u-${q.unitId}`
        : sid
          ? `#/quiz/${sid}`
          : "#/quiz/mixto",
      blob: norm(`${q.q} ${q.explanation}`),
    };
  }),
  ...ALL_FLASHCARDS.map((f) => {
    const sid = FLASHCARD_SYSTEM[f.id];
    return {
      key: `f-${f.id}`,
      group: "Tarjetas",
      title: f.front,
      sub: `${SYSTEM_MAP[sid ?? ""]?.short ?? "SOMA"} · ${f.subject}`,
      href: f.unitId
        ? `#/repaso/u-${f.unitId}`
        : sid
          ? `#/repaso/${sid}`
          : "#/repaso",
      blob: norm(`${f.front} ${f.back}`),
    };
  }),
  ...ATLAS.map((p) => ({
    key: `a-${p.id}`,
    group: "Láminas del atlas",
    title: p.title,
    sub: `${SYSTEM_MAP[p.systemId]?.short ?? ""} · ${p.source}`,
    href: "#/atlas",
    blob: norm(`${p.title} ${p.caption ?? ""} ${p.identify ?? ""}`),
  })),
];

const GROUP_ORDER = [
  "Sistemas",
  "Unidades",
  "Casos clínicos",
  "Preguntas",
  "Tarjetas",
  "Láminas del atlas",
];

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setQuery("");
      setActive(0);
    }
  }

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => window.clearTimeout(t);
  }, [open]);

  const results = useMemo<PaletteItem[]>(() => {
    const tokens = norm(query).split(/\s+/).filter(Boolean);
    if (tokens.length === 0) return [];
    const scored = INDEX.map((item) => {
      let score = 0;
      for (const tok of tokens) {
        if (!item.blob.includes(tok)) return null;
        if (norm(item.title).startsWith(tok)) score += 3;
        else if (norm(item.title).includes(tok)) score += 2;
        else score += 1;
      }
      return { item, score };
    }).filter((r): r is { item: PaletteItem; score: number } => r !== null);
    scored.sort((a, b) => b.score - a.score);
    const perGroup = new Map<string, number>();
    const out: PaletteItem[] = [];
    for (const { item } of scored) {
      const n = perGroup.get(item.group) ?? 0;
      if (n >= 6) continue;
      perGroup.set(item.group, n + 1);
      out.push(item);
      if (out.length >= 24) break;
    }
    out.sort(
      (a, b) => GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group),
    );
    return out;
  }, [query]);

  if (!open) return null;

  function go(href: string) {
    onClose();
    if (window.location.hash === href) return;
    window.location.hash = href;
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(results.length - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const item = results[active];
      if (item) go(item.href);
    }
  }

  let lastGroup = "";

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center px-3 pt-[7vh] sm:px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Buscar en SOMA"
    >
      <button
        type="button"
        aria-label="Cerrar búsqueda"
        className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="card animate-fade-up relative w-full max-w-xl overflow-hidden shadow-2xl">
        <div className="flex items-center gap-2.5 border-b border-line px-4 py-3">
          <Search size={18} className="shrink-0 text-accent" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            type="text"
            placeholder="Busca un tema, pregunta, tarjeta o lámina…"
            className="min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-ink3"
            aria-label="Buscar en SOMA"
          />
          <kbd className="kbd shrink-0">esc</kbd>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {query.trim() === "" ? (
            <p className="px-3 py-6 text-center text-sm text-ink3">
              Escribe para buscar entre {SYSTEMS.length} sistemas,{" "}
              {ALL_QUESTIONS.length} preguntas, {ALL_FLASHCARDS.length} tarjetas
              y {ATLAS.length} láminas.
            </p>
          ) : results.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-ink3">
              Nada coincide con «{query}». Prueba con otra palabra (sin acentos
              también funciona).
            </p>
          ) : (
            results.map((item, i) => {
              const header = item.group !== lastGroup ? item.group : null;
              lastGroup = item.group;
              return (
                <div key={item.key}>
                  {header && (
                    <p className="label-xs px-3 pt-2.5 pb-1">{header}</p>
                  )}
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(item.href)}
                    className={`flex w-full flex-col rounded-xl px-3 py-2 text-left transition ${
                      i === active ? "bg-accentsoft" : "hover:bg-surface2"
                    }`}
                  >
                    <span className="line-clamp-2 text-sm font-semibold text-ink">
                      {item.title}
                    </span>
                    <span className="mt-0.5 line-clamp-1 text-xs text-ink3">
                      {item.sub}
                    </span>
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center gap-3 border-t border-line px-4 py-2 text-[11px] text-ink3">
          <span>
            <kbd className="kbd">↑↓</kbd> navegar
          </span>
          <span>
            <kbd className="kbd">Enter</kbd> abrir
          </span>
          <span>
            <kbd className="kbd">Esc</kbd> cerrar
          </span>
        </div>
      </div>
    </div>
  );
}
