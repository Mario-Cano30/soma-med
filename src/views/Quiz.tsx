import { useMemo, useState } from "react";
import { ListChecks, Sparkles, Trophy } from "lucide-react";
import { QuizRunner } from "../components/QuizRunner";
import { SYSTEM_MAP, accentOf } from "../data";
import { UNIT_MAP } from "../data/unidades";
import { buildQuiz } from "../lib/quiz";

export function QuizView({ target }: { target: string }) {
  const [seed, setSeed] = useState(0);
  return (
    <QuizSession
      key={seed}
      target={target}
      onRetry={() => setSeed((s) => s + 1)}
    />
  );
}

function QuizSession({
  target,
  onRetry,
}: {
  target: string;
  onRetry: () => void;
}) {
  const data = useMemo(() => buildQuiz(target), [target]);

  const unit =
    data.mode === "unidad" && data.unitId ? UNIT_MAP[data.unitId] : undefined;
  const sys = data.systemId ? SYSTEM_MAP[data.systemId] : undefined;

  let label = "Sesión rápida · 10";
  let labelIcon = <Sparkles size={13} />;
  let accent = "var(--accent)";
  let backHref = "#/inicio";
  let backLabel = "Ir al inicio";
  let kind: "practice" | "exam" = "practice";
  let recordAsExam = false;

  if (unit) {
    label = `U${unit.n} · ${unit.short}`;
    labelIcon = <ListChecks size={13} />;
    accent = accentOf(unit.systemId);
    backHref = `#/unidad/${unit.id}`;
    backLabel = "Volver a la unidad";
  } else if (sys) {
    label = `${sys.emoji} ${sys.short}`;
    labelIcon = <ListChecks size={13} />;
    accent = accentOf(sys.id);
    backHref = `#/sistema/${sys.id}`;
    backLabel = "Volver al sistema";
  } else if (data.mode === "examen") {
    label = "Examen mixto · 20";
    labelIcon = <Trophy size={13} />;
    accent = "var(--gold)";
    backHref = "#/practicar";
    backLabel = "Volver a practicar";
    kind = "exam";
    recordAsExam = true;
  }

  return (
    <QuizRunner
      items={data.items}
      kind={kind}
      label={label}
      labelIcon={labelIcon}
      accent={accent}
      backHref={backHref}
      backLabel={backLabel}
      recordAsExam={recordAsExam}
      onRetry={onRetry}
      retryLabel={data.mode === "unidad" ? "Otra ronda" : "Reintentar"}
    />
  );
}
