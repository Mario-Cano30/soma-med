import { useEffect, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Lightbulb,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import {
  ALL_FLASHCARDS,
  FLASHCARD_SYSTEM,
  SYSTEM_MAP,
  accentOf,
} from "../data";
import { UNIT_MAP, findUnit } from "../data/unidades";
import { todayISO } from "../lib/dates";
import { GRADES, previewInterval } from "../lib/srs";
import type { Grade } from "../lib/srs";
import { useStore } from "../lib/store-context";
import type { Flashcard, SrsCard } from "../types";
import { ProgressBar } from "../components/ProgressBar";
import { SubjectBadge } from "../components/SubjectBadge";

interface QueueItem {
  card: Flashcard;
  systemId: string;
  systemName: string;
  emoji: string;
  accent: string;
}

const TONE_VAR: Record<string, string> = {
  rose: "var(--bad)",
  amber: "var(--warn)",
  teal: "var(--accent)",
  emerald: "var(--good)",
};

function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

interface Scope {
  cards: Flashcard[];
  label: string;
  emoji: string;
  accent: string;
  backHref: string;
  backLabel: string;
}

function resolveScope(param?: string): Scope {
  if (param && param.startsWith("u-")) {
    const unit = findUnit(param.slice(2));
    if (unit) {
      return {
        cards: unit.flashcards,
        label: `U${unit.n} · ${unit.short}`,
        emoji: unit.emoji,
        accent: accentOf(unit.systemId),
        backHref: `#/unidad/${unit.id}`,
        backLabel: "Volver a la unidad",
      };
    }
  }
  if (param && SYSTEM_MAP[param]) {
    const sys = SYSTEM_MAP[param];
    return {
      cards: sys.flashcards,
      label: sys.name,
      emoji: sys.emoji,
      accent: accentOf(sys.id),
      backHref: `#/sistema/${sys.id}`,
      backLabel: "Volver al sistema",
    };
  }
  return {
    cards: ALL_FLASHCARDS,
    label: "Todo SOMA",
    emoji: "🧠",
    accent: "var(--accent)",
    backHref: "#/practicar",
    backLabel: "Volver a practicar",
  };
}

function toItems(cards: Flashcard[], scope: Scope): QueueItem[] {
  return cards.map((card) => {
    const sid = card.unitId
      ? (UNIT_MAP[card.unitId]?.systemId ?? FLASHCARD_SYSTEM[card.id] ?? "")
      : (FLASHCARD_SYSTEM[card.id] ?? "");
    const sys = SYSTEM_MAP[sid];
    return {
      card,
      systemId: sid,
      systemName: sys?.short ?? scope.label,
      emoji: sys?.emoji ?? scope.emoji,
      accent: sys ? accentOf(sys.id) : scope.accent,
    };
  });
}

function buildQueue(scope: Scope, srs: Record<string, SrsCard>): QueueItem[] {
  const today = todayISO();
  const items = toItems(scope.cards, scope);
  const due: QueueItem[] = [];
  const fresh: QueueItem[] = [];
  for (const item of items) {
    const card = srs[item.card.id];
    if (!card) fresh.push(item);
    else if (card.due !== "" && card.due <= today) due.push(item);
  }
  return [...shuffle(due), ...shuffle(fresh).slice(0, 12)];
}

export function ReviewView({ systemId }: { systemId?: string }) {
  const [seed, setSeed] = useState(0);
  return (
    <ReviewSession
      key={`${systemId ?? "todo"}-${seed}`}
      systemId={systemId}
      onRestart={() => setSeed((s) => s + 1)}
    />
  );
}

function ReviewSession({
  systemId,
  onRestart,
}: {
  systemId?: string;
  onRestart: () => void;
}) {
  const { progress, gradeCard } = useStore();
  const scope = resolveScope(systemId);
  const [queue, setQueue] = useState<QueueItem[]>(() =>
    buildQueue(scope, progress.srs),
  );
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [reviewed, setReviewed] = useState(0);
  const [again, setAgain] = useState(0);
  const [done, setDone] = useState(false);

  const item = !done && pos < queue.length ? queue[pos] : undefined;
  const prevCard = item ? progress.srs[item.card.id] : undefined;
  const total = queue.length;

  function startAll() {
    setQueue(shuffle(toItems(scope.cards, scope)));
    setPos(0);
    setFlipped(false);
    setReviewed(0);
    setAgain(0);
    setDone(false);
  }

  function grade(quality: Grade) {
    if (!item) return;
    gradeCard(item.card.id, quality);
    setReviewed((r) => r + 1);
    if (quality === 1) setAgain((a) => a + 1);
    setFlipped(false);
    if (pos + 1 >= total) setDone(true);
    else setPos((p) => p + 1);
  }

  // Atajos de teclado: espacio = voltear · 1-4 = calificar
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (done || !item) return;
      const active = document.activeElement;
      const isButton =
        active instanceof HTMLElement && active.tagName === "BUTTON";
      if (e.key === " " && !isButton) {
        e.preventDefault();
        setFlipped(true);
        return;
      }
      if (flipped && ["1", "2", "3", "4"].includes(e.key)) {
        const g = GRADES[Number(e.key) - 1];
        if (g) grade(g.grade);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Cola vacía desde el inicio: todo al día
  if (total === 0) {
    return (
      <div className="mx-auto max-w-lg">
        <a
          href={scope.backHref}
          className="inline-flex items-center gap-1.5 text-sm text-ink2 transition hover:text-ink"
        >
          <ArrowLeft size={16} /> Volver
        </a>
        <div className="card mt-5 p-8 text-center sm:p-10">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-accentsoft text-accent">
            <Sparkles size={28} />
          </span>
          <h1 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink">
            Todo al día
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink2">
            No hay tarjetas pendientes de {scope.label} por ahora. El repaso
            espaciado te las devolverá cuando toque; si quieres adelantar,
            repasa todo de nuevo.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={startAll}
              className="btn btn-primary"
            >
              <RotateCcw size={15} /> Repasar todas de nuevo
            </button>
            <a href={scope.backHref} className="btn btn-outline">
              {scope.backLabel}
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Sesión terminada
  if (done) {
    const accuracy =
      reviewed > 0 ? Math.round(((reviewed - again) / reviewed) * 100) : 0;
    return (
      <div className="mx-auto max-w-lg">
        <div className="card p-8 text-center sm:p-10">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-accentsoft text-accent">
            <Sparkles size={28} />
          </span>
          <h1 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink">
            Ronda completada
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink2">
            {reviewed}{" "}
            {reviewed === 1 ? "tarjeta repasada" : "tarjetas repasadas"}
            {again > 0
              ? ` · ${again} para volver a ver hoy`
              : " · ninguna se te resistió"}
            . El algoritmo ya programó cuándo te toca ver cada una otra vez.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2 text-xs font-semibold">
            <span className="chip text-accent">+{reviewed * 4} XP aprox.</span>
            <span className="chip">Retención de la ronda: {accuracy}%</span>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onRestart}
              className="btn btn-primary"
            >
              <RotateCcw size={15} /> Otra ronda
            </button>
            <a href={scope.backHref} className="btn btn-outline">
              {scope.backLabel}
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (!item) return null;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <a
          href={scope.backHref}
          className="inline-flex items-center gap-1.5 text-sm text-ink2 transition hover:text-ink"
        >
          <ArrowLeft size={16} /> Salir
        </a>
        <div className="flex items-center gap-2 text-xs">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold"
            style={{
              backgroundColor: `color-mix(in srgb, ${item.accent} 13%, transparent)`,
              color: item.accent,
            }}
          >
            {item.emoji} {scope.label}
          </span>
          <span className="num font-semibold text-ink2">
            {pos + 1} / {total}
          </span>
        </div>
      </div>

      <ProgressBar
        value={pos / total}
        color={item.accent}
        height="h-2"
        label="Avance del repaso"
      />

      {/* Tarjeta con volteo 3D */}
      <div className="flip-scene mx-auto w-full max-w-2xl pt-1">
        <div
          className={`flip-inner h-[380px] sm:h-[420px] ${flipped ? "flipped" : ""}`}
        >
          <button
            type="button"
            onClick={() => setFlipped(true)}
            className={`flip-face absolute inset-0 flex h-full w-full flex-col rounded-3xl border border-line bg-surface p-6 text-left transition hover:border-linestrong sm:p-8 ${
              flipped ? "pointer-events-none" : ""
            }`}
            style={{
              boxShadow: "0 24px 50px -30px rgb(var(--shadow-rgb) / 0.35)",
              backgroundImage: `linear-gradient(160deg, color-mix(in srgb, ${item.accent} 8%, transparent), transparent 55%)`,
            }}
            aria-label="Voltear tarjeta para ver la respuesta"
          >
            <span className="flex items-center justify-between gap-2">
              <SubjectBadge subject={item.card.subject} />
              <span className="text-xs text-ink3">Pregunta</span>
            </span>
            {item.card.image && (
              <span className="mt-3 flex justify-center">
                <img
                  src={item.card.image}
                  alt={item.card.imageAlt ?? "Imagen de la tarjeta"}
                  className="max-h-36 rounded-xl border border-line object-contain"
                  loading="lazy"
                />
              </span>
            )}
            <span className="flex flex-1 items-center justify-center py-3 text-center">
              <span className="font-display text-xl leading-snug font-medium text-ink sm:text-2xl">
                {item.card.front}
              </span>
            </span>
            <span className="flex items-center justify-center gap-1.5 text-xs text-ink3">
              <RotateCcw size={13} /> Toca la tarjeta o presiona espacio para
              voltear
            </span>
          </button>

          <div
            className={`flip-face flip-back absolute inset-0 flex flex-col overflow-y-auto rounded-3xl border p-6 sm:p-8 ${
              flipped ? "" : "pointer-events-none"
            }`}
            style={{
              backgroundColor: "var(--surface)",
              borderColor: `color-mix(in srgb, ${item.accent} 42%, var(--line))`,
              boxShadow: "0 24px 50px -30px rgb(var(--shadow-rgb) / 0.35)",
            }}
            aria-hidden={!flipped}
          >
            <div className="flex items-center justify-between gap-2">
              <SubjectBadge subject={item.card.subject} />
              <span
                className="text-[11px] font-semibold tracking-wider uppercase"
                style={{ color: item.accent }}
              >
                Respuesta
              </span>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center gap-3 py-3 text-center">
              <p className="text-base leading-relaxed text-ink sm:text-lg">
                {item.card.back}
              </p>
              {item.card.detail && (
                <p className="flex max-w-lg items-start gap-1.5 text-left text-xs leading-relaxed text-ink2 sm:text-sm">
                  <Lightbulb
                    size={15}
                    className="mt-0.5 shrink-0 text-accent"
                  />
                  <span>{item.card.detail}</span>
                </p>
              )}
            </div>
            {item.card.source && (
              <p className="flex items-center justify-center gap-1.5 text-[11px] text-ink3">
                <BookOpen size={11} /> {item.card.source}
              </p>
            )}
          </div>
        </div>
      </div>

      {flipped ? (
        <div className="mx-auto max-w-2xl animate-fade-up">
          <p className="mb-2 text-center text-xs text-ink3">
            ¿Qué tan bien la sabías? Elige para programar el próximo repaso
          </p>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {GRADES.map((g) => {
              const col = TONE_VAR[g.tone] ?? "var(--accent)";
              return (
                <button
                  key={g.grade}
                  type="button"
                  onClick={() => grade(g.grade)}
                  className="flex flex-col items-center rounded-2xl border px-3 py-3 text-sm font-semibold transition hover:-translate-y-0.5 active:scale-[0.97]"
                  style={{
                    borderColor: `color-mix(in srgb, ${col} 38%, transparent)`,
                    backgroundColor: `color-mix(in srgb, ${col} 10%, var(--surface))`,
                    color: col,
                  }}
                >
                  <span>{g.label}</span>
                  <span className="mt-0.5 text-[11px] font-medium opacity-80">
                    {previewInterval(prevCard, g.grade, todayISO())}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-2.5 text-center text-[11px] text-ink3">
            Atajos: <kbd className="kbd">espacio</kbd> voltear ·{" "}
            <kbd className="kbd">1</kbd>–<kbd className="kbd">4</kbd> calificar
          </p>
        </div>
      ) : (
        <p className="text-center text-xs text-ink3">
          Primero intenta recordar la respuesta antes de voltear: el esfuerzo es
          lo que fija la memoria.
        </p>
      )}
    </div>
  );
}
