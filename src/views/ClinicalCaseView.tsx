import { useState } from "react";
import {
  Activity,
  ArrowRight,
  Check,
  ClipboardList,
  Lightbulb,
  RotateCcw,
  Stethoscope,
  X,
} from "lucide-react";
import { CASES_BY_SYSTEM } from "../data/cases";

export function ClinicalCaseView({ systemId }: { systemId: string }) {
  const list = CASES_BY_SYSTEM[systemId] ?? [];
  const [caseIdx, setCaseIdx] = useState(0);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const c = list[caseIdx];

  if (!c) return null;

  function selectCase(i: number) {
    setCaseIdx(i);
    setIdx(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  }

  const step = c.steps[idx];
  const isLast = idx === c.steps.length - 1;
  const letters = ["A", "B", "C", "D"];

  function choose(i: number) {
    if (picked !== null) return;
    setPicked(i);
    if (i === step.answer) setScore((s) => s + 1);
  }

  function next() {
    if (picked === null) return;
    if (isLast) {
      setDone(true);
    } else {
      setIdx(idx + 1);
      setPicked(null);
    }
  }

  function restart() {
    setIdx(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  }

  return (
    <div className="space-y-5">
      {list.length > 1 && (
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Casos clínicos del sistema"
        >
          {list.map((cc, i) => (
            <button
              key={cc.id}
              type="button"
              role="tab"
              aria-selected={i === caseIdx}
              onClick={() => selectCase(i)}
              className={`chip ${i === caseIdx ? "chip-active" : ""}`}
            >
              Caso {i + 1}
            </button>
          ))}
        </div>
      )}
      <header>
        <p className="kicker">Caso clínico integrador</p>
        <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {c.title}
        </h2>
        <p className="mt-1 text-sm text-ink3">
          Lee la viñeta, revisa los hallazgos y razona paso a paso. Sin
          cronómetro: aquí importa el porqué.
        </p>
      </header>

      <section className="card p-5 sm:p-6" aria-label="Viñeta del caso">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-accentsoft text-accent">
            <Stethoscope size={15} />
          </span>
          <h3 className="text-sm font-bold tracking-wide text-ink uppercase">
            Viñeta
          </h3>
        </div>
        <p className="mt-3 text-[15px] leading-relaxed text-ink2">
          {c.vignette}
        </p>
        {c.vitals && (
          <p className="num mt-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface2 px-3 py-1.5 text-xs text-ink2">
            <Activity size={13} className="text-accent" /> {c.vitals}
          </p>
        )}
      </section>

      <section className="card p-5 sm:p-6" aria-label="Hallazgos">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-accentsoft text-accent">
            <ClipboardList size={15} />
          </span>
          <h3 className="text-sm font-bold tracking-wide text-ink uppercase">
            Hallazgos
          </h3>
        </div>
        <ul className="mt-3 space-y-2">
          {c.findings.map((f, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-ink2"
            >
              <span
                className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent"
                aria-hidden="true"
              />
              {f}
            </li>
          ))}
        </ul>
      </section>

      {!done ? (
        <section className="card p-5 sm:p-6" aria-label={`Paso ${idx + 1}`}>
          <div className="flex items-center justify-between gap-3">
            <p className="label-xs">
              Paso {idx + 1} de {c.steps.length}
            </p>
            <p className="num text-xs text-ink3">
              Aciertos: {score}/{c.steps.length}
            </p>
          </div>
          <h3 className="mt-2.5 text-lg leading-snug font-semibold text-ink">
            {step.q}
          </h3>

          <div className="mt-4 space-y-2.5">
            {step.options.map((opt, i) => {
              const isPicked = picked === i;
              const isCorrect = i === step.answer;
              let cls = "opt opt-idle";
              if (picked !== null) {
                if (isCorrect) cls = "opt opt-correct";
                else if (isPicked) cls = "opt opt-wrong";
                else cls = "opt opt-dim";
              }
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => choose(i)}
                  aria-pressed={picked !== null ? isPicked : undefined}
                  className={`${cls} w-full text-left`}
                >
                  <span className="flex items-start gap-3">
                    <span className="num grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-line bg-surface2 text-xs font-bold text-ink2">
                      {letters[i]}
                    </span>
                    <span className="flex-1 text-sm leading-relaxed">
                      {opt}
                    </span>
                    {picked !== null && isCorrect && (
                      <Check size={17} className="mt-0.5 shrink-0" />
                    )}
                    {picked !== null && isPicked && !isCorrect && (
                      <X size={17} className="mt-0.5 shrink-0" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div
              className={`mt-4 rounded-2xl border p-4 ${
                picked === step.answer ? "fb-good" : "fb-bad"
              }`}
            >
              <p className="text-sm font-semibold text-ink">
                {picked === step.answer
                  ? "Correcto. Así se razona:"
                  : "No exactamente. La clave es esta:"}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink2">
                {step.why}
              </p>
            </div>
          )}

          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={next}
              disabled={picked === null}
              className="btn btn-primary disabled:opacity-40"
            >
              {isLast ? "Ver el desenlace" : "Siguiente paso"}{" "}
              <ArrowRight size={15} />
            </button>
          </div>
        </section>
      ) : (
        <section className="space-y-4" aria-label="Desenlace del caso">
          <div className="card p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="label-xs">Desenlace</p>
              <p className="num text-xs text-ink3">
                Resultado: {score}/{c.steps.length}
              </p>
            </div>
            <p className="mt-2.5 text-[15px] leading-relaxed text-ink2">
              {c.closure}
            </p>
          </div>
          <div className="fb-warn rounded-2xl border p-4 sm:p-5">
            <p className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Lightbulb size={16} className="text-warn" /> Para llevarte
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink2">
              {c.takeaway}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={restart} className="btn btn-outline">
              <RotateCcw size={15} /> Rehacer el caso
            </button>
            <p className="text-xs text-ink3">
              Fuente: <span className="font-semibold">{c.source}</span>
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
