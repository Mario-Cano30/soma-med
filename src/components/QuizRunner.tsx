import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CircleCheck,
  CircleX,
  Clock,
  Lightbulb,
  Link2,
  RotateCcw,
  ShieldAlert,
  Timer,
  Trophy,
  ZoomIn,
} from "lucide-react";
import { QUESTION_SYSTEM, SYSTEM_MAP, accentOf } from "../data";
import { UNIT_MAP } from "../data/unidades";
import { layersOf } from "../lib/explain";
import { formatSeconds } from "../lib/format";
import type { QuizItem } from "../lib/quiz";
import { useStore } from "../lib/store-context";
import type { Question } from "../types";
import { SUBJECT_MAP } from "../types";
import { Lightbox } from "./Lightbox";
import { ProgressBar } from "./ProgressBar";
import { Ring } from "./Ring";
import { SubjectBadge } from "./SubjectBadge";

const LETTERS = ["A", "B", "C", "D"];

/** Bloques completos de explicación: iguales al responder y al repasar resultados. */
function FeedbackLayers({ q }: { q: Question }) {
  const unit = q.unitId ? UNIT_MAP[q.unitId] : undefined;
  const sid = QUESTION_SYSTEM[q.id];
  return (
    <div className="mt-3 space-y-3">
      {layersOf(q).map((l) => {
        const Icon = l.icon;
        return (
          <div key={l.label}>
            <p
              className={`label-xs flex items-center gap-1.5 ${
                l.tone === "warn" ? "text-warn" : ""
              }`}
            >
              <Icon size={13} /> {l.label}
            </p>
            <p className="mt-0.5 text-sm leading-relaxed text-ink2">{l.text}</p>
          </div>
        );
      })}
      {unit?.corr && unit.corr.length > 0 && (
        <div>
          <p className="label-xs flex items-center gap-1.5">
            <Link2 size={13} /> Conecta con
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {unit.corr.map((c) => (
              <a
                key={`${c.unitId}-${c.label}`}
                href={`#/unidad/${c.unitId}`}
                className="chip transition hover:border-accent"
              >
                {c.label}
              </a>
            ))}
          </div>
        </div>
      )}
      <div className="flex flex-wrap gap-2 pt-1">
        {unit ? (
          <a href={`#/unidad/${unit.id}`} className="btn btn-ghost btn-sm">
            Ver fisiología y micrografías de esta unidad{" "}
            <ArrowRight size={13} />
          </a>
        ) : sid ? (
          <a href={`#/sistema/${sid}`} className="btn btn-ghost btn-sm">
            Ver el sistema completo <ArrowRight size={13} />
          </a>
        ) : null}
      </div>
    </div>
  );
}

export interface QuizOutcome {
  answers: (number | null)[];
  seconds: number;
  auto: boolean;
}

export interface QuizRunnerProps {
  items: QuizItem[];
  /** practice: retroalimentación inmediata · exam: sin pistas hasta el final */
  kind: "practice" | "exam";
  label: string;
  labelIcon?: ReactNode;
  accent?: string;
  backHref: string;
  backLabel?: string;
  /** Límite global en segundos (simulacro). */
  timeLimitSec?: number;
  /** Límite por pregunta en segundos (identificación rápida). */
  perQuestionSec?: number;
  /** Registra el examen en el historial (modo examen / simulacro). */
  recordAsExam?: boolean;
  onFinish?: (outcome: QuizOutcome) => void;
  onRetry?: () => void;
  retryLabel?: string;
  /** Muestra las imágenes a lo grande (identificación). */
  bigImages?: boolean;
}

export function QuizRunner({
  items,
  kind,
  label,
  labelIcon,
  accent = "var(--accent)",
  backHref,
  backLabel = "Salir",
  timeLimitSec,
  perQuestionSec,
  recordAsExam = false,
  onFinish,
  onRetry,
  retryLabel = "Reintentar",
  bigImages = false,
}: QuizRunnerProps) {
  const { recordAnswer, recordExam } = useStore();
  const total = items.length;
  const exam = kind === "exam";

  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    items.map(() => null),
  );
  const [finished, setFinished] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [auto, setAuto] = useState(false);
  const [qLeft, setQLeft] = useState(perQuestionSec ?? 0);
  const [zoom, setZoom] = useState<number | null>(null);

  const startedAt = useRef(0);
  const finishedRef = useRef(false);
  const answersRef = useRef<(number | null)[]>(items.map(() => null));
  const idxRef = useRef(0);
  const finishRef = useRef(finish);

  const it = items[Math.min(idx, Math.max(0, total - 1))];
  const picked = answers[idx] ?? null;
  const revealed = !exam && picked !== null;
  const isCorrect = revealed && !!it && picked === it.answer;
  const answered = picked !== null;
  const imgs = it?.q.images ?? [];

  function finish(autoSubmit: boolean) {
    if (finishedRef.current) return;
    finishedRef.current = true;
    const ans = answersRef.current;
    const start = startedAt.current || Date.now();
    const elapsed = Math.max(1, Math.round((Date.now() - start) / 1000));
    let correct = 0;
    const wrongSystems = new Set<string>();
    items.forEach((item, i) => {
      if (ans[i] === item.answer) correct += 1;
      else {
        const sid = QUESTION_SYSTEM[item.q.id];
        if (sid) wrongSystems.add(sid);
      }
    });
    if (exam) {
      items.forEach((item, i) => recordAnswer(item.q, ans[i] === item.answer));
      if (recordAsExam) {
        recordExam({
          date: new Date().toISOString(),
          score: correct,
          total,
          seconds: elapsed,
          wrongSystems: [...wrongSystems],
        });
      }
    }
    setSeconds(elapsed);
    setAuto(autoSubmit);
    setFinished(true);
    setZoom(null);
    onFinish?.({ answers: ans, seconds: elapsed, auto: autoSubmit });
  }

  // Mantener los refs sincronizados para los temporizadores (no se tocan en render)
  useEffect(() => {
    finishRef.current = finish;
  });
  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);
  useEffect(() => {
    idxRef.current = idx;
  }, [idx]);

  // Cronómetro global + cuenta regresiva del simulacro
  useEffect(() => {
    if (finished) return;
    if (startedAt.current === 0) startedAt.current = Date.now();
    const t = window.setInterval(() => {
      const el = Math.floor((Date.now() - startedAt.current) / 1000);
      setSeconds(el);
      if (timeLimitSec !== undefined && el >= timeLimitSec) {
        finishRef.current(true);
      }
    }, 500);
    return () => window.clearInterval(t);
  }, [finished, timeLimitSec]);

  // Cuenta regresiva por pregunta (identificación rápida)
  useEffect(() => {
    if (perQuestionSec === undefined || finished || answered) return;
    const start = Date.now();
    const t = window.setInterval(() => {
      const left = perQuestionSec - (Date.now() - start) / 1000;
      setQLeft(Math.max(0, Math.ceil(left)));
      if (left <= 0) {
        window.clearInterval(t);
        if (finishedRef.current) return;
        const cur = idxRef.current;
        if (answersRef.current[cur] !== null) return;
        const item = items[cur];
        if (!item) return;
        if (!exam) recordAnswer(item.q, false);
        if (cur >= total - 1) {
          finishRef.current(false);
        } else {
          setQLeft(perQuestionSec);
          setIdx(cur + 1);
        }
      }
    }, 200);
    return () => window.clearInterval(t);
  }, [
    idx,
    finished,
    perQuestionSec,
    answered,
    exam,
    items,
    total,
    recordAnswer,
  ]);

  function pick(optIdx: number) {
    if (finished || !it) return;
    if (!exam && answersRef.current[idx] !== null) return;
    const next = [...answersRef.current];
    next[idx] = optIdx;
    answersRef.current = next;
    setAnswers(next);
    if (!exam) recordAnswer(it.q, optIdx === it.answer);
  }

  function next() {
    if (picked === null) return;
    if (idx < total - 1) {
      if (perQuestionSec !== undefined) setQLeft(perQuestionSec);
      setIdx(idx + 1);
    } else finish(false);
  }

  if (total === 0 || !it) {
    return (
      <div className="card mx-auto max-w-md p-8 text-center">
        <h1 className="font-display text-2xl font-semibold text-ink">
          Sin preguntas todavía
        </h1>
        <p className="mt-2 text-sm text-ink2">
          Este tema aún no tiene preguntas en el banco.
        </p>
        <a href={backHref} className="btn btn-primary mt-5">
          {backLabel}
        </a>
      </div>
    );
  }

  if (finished) {
    return (
      <Results
        items={items}
        kind={kind}
        label={label}
        accent={accent}
        answers={answers}
        seconds={seconds}
        auto={auto}
        examXp={exam && recordAsExam}
        onRetry={onRetry}
        retryLabel={retryLabel}
        backHref={backHref}
        backLabel={backLabel}
      />
    );
  }

  const progress = (idx + (picked !== null ? 1 : 0)) / total;
  const remaining =
    timeLimitSec !== undefined
      ? Math.max(0, timeLimitSec - seconds)
      : undefined;
  const timeLow = remaining !== undefined && remaining <= 30;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Cabecera de sesión */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <a
          href={backHref}
          className="inline-flex items-center gap-1.5 text-sm text-ink2 transition hover:text-ink"
        >
          <ArrowLeft size={16} /> {backLabel}
        </a>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {remaining !== undefined && (
            <span
              className={`chip num ${timeLow ? "fb-bad font-bold text-bad" : "font-semibold"}`}
              aria-label={`Tiempo restante ${formatSeconds(remaining)}`}
            >
              <Timer size={13} /> {formatSeconds(remaining)}
            </span>
          )}
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold"
            style={{
              backgroundColor: `color-mix(in srgb, ${accent} 13%, transparent)`,
              color: accent,
            }}
          >
            {labelIcon}
            {label}
          </span>
          <span className="num font-semibold text-ink2">
            {idx + 1} / {total}
          </span>
        </div>
      </div>

      <ProgressBar
        value={progress}
        color={accent}
        height="h-2"
        label="Avance de la sesión"
      />

      {/* Pregunta */}
      <div key={idx} className="card animate-fade-up p-5 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <SubjectBadge subject={it.q.subject} />
          {exam && (
            <span className="text-[11px] text-ink3">
              Sin retroalimentación hasta el final
            </span>
          )}
          {perQuestionSec !== undefined && !revealed && (
            <span
              className="chip num ml-auto font-semibold"
              aria-label={`Tiempo restante de esta pregunta: ${qLeft} segundos`}
            >
              <Clock size={13} /> {qLeft}s
            </span>
          )}
        </div>

        {imgs.length > 0 && (
          <div
            className={
              bigImages
                ? "mt-4"
                : imgs.length > 1
                  ? "mt-4 grid gap-2.5 sm:grid-cols-2"
                  : "mt-4"
            }
          >
            {imgs.map((im, i) => (
              <button
                key={`${im.src}-${i}`}
                type="button"
                onClick={() => setZoom(i)}
                className={`plate plate-zoom group relative block w-full ${
                  bigImages
                    ? ""
                    : imgs.length > 1
                      ? "aspect-[4/3]"
                      : "aspect-[16/10]"
                }`}
                aria-label={`Ampliar imagen: ${im.alt ?? "figura de la pregunta"}`}
              >
                <img
                  src={im.src}
                  alt={im.alt ?? "Figura de la pregunta"}
                  className={
                    bigImages
                      ? "mx-auto max-h-[48vh] w-full"
                      : "mx-auto h-full w-full"
                  }
                  loading="lazy"
                />
                <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-lg border border-line bg-surface/90 px-2 py-1 text-[11px] font-semibold text-ink2 shadow-sm backdrop-blur transition group-hover:text-ink">
                  <ZoomIn size={13} /> Ampliar
                </span>
              </button>
            ))}
          </div>
        )}

        <h1 className="mt-4 text-xl leading-snug font-semibold text-ink sm:text-2xl">
          {it.q.q}
        </h1>

        <div
          className="mt-6 grid gap-3"
          role="group"
          aria-label="Opciones de respuesta"
        >
          {it.options.map((opt, i) => {
            const chosen = picked === i;
            let optCls = "opt-idle";
            let letterCls = "";
            if (exam) {
              if (chosen) {
                optCls = "opt-chosen";
                letterCls = "opt-letter-chosen";
              }
            } else if (revealed) {
              if (i === it.answer) {
                optCls = "opt-correct";
                letterCls = "opt-letter-correct";
              } else if (chosen) {
                optCls = "opt-wrong";
                letterCls = "opt-letter-wrong";
              } else {
                optCls = "opt-dim";
              }
            }
            return (
              <button
                key={i}
                type="button"
                disabled={revealed}
                onClick={() => pick(i)}
                aria-pressed={chosen}
                className={`opt ${optCls} ${revealed ? "cursor-default" : ""}`}
              >
                <span className={`opt-letter ${letterCls}`}>{LETTERS[i]}</span>
                <span className="flex-1 leading-relaxed">{opt}</span>
                {revealed && i === it.answer && (
                  <CircleCheck
                    size={20}
                    className="shrink-0 text-good"
                    aria-hidden="true"
                  />
                )}
                {revealed && chosen && i !== it.answer && (
                  <CircleX
                    size={20}
                    className="shrink-0 text-bad"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {revealed && (
          <div
            className={`mt-5 animate-pop rounded-2xl border p-4 sm:p-5 ${
              isCorrect ? "fb-good" : "fb-bad"
            }`}
          >
            <p
              className={`flex items-center gap-2 text-sm font-semibold ${
                isCorrect ? "text-good" : "text-bad"
              }`}
            >
              {isCorrect ? <Lightbulb size={16} /> : <ShieldAlert size={16} />}
              {isCorrect
                ? "¡Correcto!"
                : `Casi — la respuesta correcta era ${LETTERS[it.answer]}`}
            </p>
            <FeedbackLayers q={it.q} />
            {it.q.source && (
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/70 px-2.5 py-1 text-[11px] text-ink3">
                <BookOpen size={11} /> {it.q.source}
              </p>
            )}
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-ink3">
            {exam
              ? picked !== null
                ? "Respuesta registrada. Puedes cambiarla antes de continuar."
                : "Elige una opción para continuar."
              : revealed
                ? "Lee la explicación y continúa."
                : "Elige la mejor respuesta."}
          </p>
          <div className="flex items-center gap-2">
            {exam && idx > 0 && (
              <button
                type="button"
                onClick={() => setIdx(idx - 1)}
                className="btn btn-outline"
              >
                <ArrowLeft size={15} /> Anterior
              </button>
            )}
            <button
              type="button"
              onClick={next}
              disabled={picked === null}
              className="btn btn-primary"
            >
              {idx === total - 1
                ? exam
                  ? "Terminar"
                  : "Ver resultados"
                : "Siguiente"}
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {zoom !== null && imgs[zoom] && (
        <Lightbox
          items={imgs.map((im) => ({
            image: im.src,
            title: im.alt ?? "Figura de la pregunta",
          }))}
          index={zoom}
          onClose={() => setZoom(null)}
          onIndex={(i) => setZoom(i)}
        />
      )}
    </div>
  );
}

function Results({
  items,
  kind,
  label,
  accent,
  answers,
  seconds,
  auto,
  examXp,
  onRetry,
  retryLabel,
  backHref,
  backLabel,
}: {
  items: QuizItem[];
  kind: "practice" | "exam";
  label: string;
  accent: string;
  answers: (number | null)[];
  seconds: number;
  auto: boolean;
  examXp: boolean;
  onRetry?: () => void;
  retryLabel: string;
  backHref: string;
  backLabel: string;
}) {
  const total = items.length;
  const exam = kind === "exam";
  const correct = items.reduce(
    (n, it, i) => n + (answers[i] === it.answer ? 1 : 0),
    0,
  );
  const pct = total > 0 ? correct / total : 0;

  const color =
    pct >= 0.75 ? "var(--good)" : pct >= 0.5 ? "var(--accent)" : "var(--bad)";
  const headline =
    pct >= 0.9
      ? "Impecable."
      : pct >= 0.75
        ? "Muy bien."
        : pct >= 0.5
          ? "Buen intento."
          : "Este tema pide otra vuelta.";
  const sub =
    pct >= 0.75
      ? "Se nota que lo estás entendiendo. Así se construye un buen ojo clínico."
      : pct >= 0.5
        ? "La base está. Revisa los errores y vuelve a intentarlo."
        : "Lee las explicaciones de abajo, repasa el tema y prueba de nuevo: los errores son el mejor material de estudio.";

  const xpEarned = correct * 10 + (total - correct) * 2 + (examXp ? 20 : 0);
  const wrong = items
    .map((it, i) => ({ it, i, given: answers[i] ?? null }))
    .filter(({ it, given }) => given !== it.answer);

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="card animate-fade-up p-6 text-center sm:p-9">
        <p className="kicker">
          {auto
            ? "Tiempo agotado · sesión cerrada"
            : exam
              ? "Examen terminado"
              : "Sesión terminada"}
        </p>
        <div className="mt-5 flex flex-col items-center gap-5 sm:flex-row sm:justify-center sm:gap-8">
          <Ring
            value={pct}
            size={140}
            stroke={11}
            color={color}
            ariaLabel={`${Math.round(pct * 100)} por ciento de aciertos`}
          >
            <div className="text-center">
              <p className="num text-3xl font-bold tracking-tight text-ink">
                {Math.round(pct * 100)}%
              </p>
              <p className="num text-xs text-ink3">
                {correct} de {total}
              </p>
            </div>
          </Ring>
          <div className="max-w-xs text-center sm:text-left">
            <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
              {headline}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink2">{sub}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs sm:justify-start">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-semibold"
                style={{
                  backgroundColor: `color-mix(in srgb, ${accent} 13%, transparent)`,
                  color: accent,
                }}
              >
                {label}
              </span>
              <span className="chip font-semibold text-accent">
                +{xpEarned} XP
              </span>
              <span className="chip font-semibold">
                <Clock size={13} /> {formatSeconds(seconds)}
              </span>
              {correct === total && total > 0 && (
                <span className="chip font-semibold text-gold">
                  <Trophy size={13} /> Perfecto
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {onRetry && (
            <button type="button" onClick={onRetry} className="btn btn-primary">
              <RotateCcw size={15} /> {retryLabel}
            </button>
          )}
          <a href={backHref} className="btn btn-outline">
            {backLabel}
          </a>
        </div>
      </div>

      {wrong.length > 0 && (
        <section>
          <h2 className="label-xs px-1">Para repasar ({wrong.length})</h2>
          <div className="mt-3 space-y-3">
            {wrong.map(({ it, i, given }) => {
              const sysId = QUESTION_SYSTEM[it.q.id];
              const sysMeta = sysId ? SYSTEM_MAP[sysId] : undefined;
              const givenText =
                given !== null ? it.options[given] : "Sin respuesta";
              const subj = SUBJECT_MAP[it.q.subject];
              return (
                <article key={`${it.q.id}-${i}`} className="card p-4 sm:p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <SubjectBadge subject={it.q.subject} />
                    {sysMeta && (
                      <a
                        href={`#/sistema/${sysMeta.id}`}
                        className="text-[11px] font-semibold transition hover:opacity-80"
                        style={{ color: accentOf(sysMeta.id) }}
                      >
                        {sysMeta.emoji} {sysMeta.name}
                      </a>
                    )}
                  </div>
                  <div className="mt-2.5 flex flex-col gap-3 sm:flex-row">
                    {it.q.images && it.q.images.length > 0 && (
                      <img
                        src={it.q.images[0].src}
                        alt={it.q.images[0].alt ?? "Figura de la pregunta"}
                        className="h-24 w-36 shrink-0 rounded-lg border border-line object-contain"
                        loading="lazy"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[15px] leading-snug font-semibold text-ink">
                        {it.q.q}
                      </h3>
                      <p className="mt-2 flex items-start gap-1.5 text-sm text-bad">
                        <CircleX size={16} className="mt-0.5 shrink-0" />
                        <span>
                          Tu respuesta:{" "}
                          <span className="text-ink2">{givenText}</span>
                        </span>
                      </p>
                      <p className="mt-1 flex items-start gap-1.5 text-sm text-good">
                        <CircleCheck size={16} className="mt-0.5 shrink-0" />
                        <span>
                          Correcta:{" "}
                          <span className="text-ink2">
                            {it.options[it.answer]}
                          </span>
                        </span>
                      </p>
                    </div>
                  </div>
                  <FeedbackLayers q={it.q} />
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
                    <span
                      className="rounded-full px-2.5 py-1 font-semibold"
                      style={{ backgroundColor: subj.soft, color: subj.color }}
                    >
                      {subj.name}
                    </span>
                    {it.q.source && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-ink3">
                        <BookOpen size={11} /> {it.q.source}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {wrong.length === 0 && (
        <p className="text-center text-sm text-ink2">
          Sin errores en esta sesión. El siguiente reto: un simulacro con
          tiempo.
        </p>
      )}
    </div>
  );
}
