import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  CircleX,
  Cog,
  Eye,
  Lightbulb,
  Link2,
  MessageCircle,
  ShieldAlert,
  Stethoscope,
  Target,
} from "lucide-react";
import { QUESTION_SYSTEM, SYSTEM_MAP } from "../data";
import { UNIT_MAP } from "../data/unidades";
import type { Question } from "../types";

export interface Layer {
  label: string;
  text: string;
  tone: "normal" | "warn";
  icon: LucideIcon;
}

function visualOf(q: Question): string | undefined {
  if (q.visual) return q.visual;
  const unit = q.unitId ? UNIT_MAP[q.unitId] : undefined;
  if (!unit || unit.atlas.length === 0) return undefined;
  const plate =
    (q.images?.length
      ? unit.atlas.find((p) => q.images!.some((im) => im.src === p.image))
      : undefined) ?? unit.atlas[0];
  return plate.identify ?? plate.caption ?? plate.fn ?? plate.title;
}

/**
 * Explicación completa en bloques (estilo referencia, mejorada v0.4):
 * Explicación → En simple → Funcionamiento completo → ¿Por qué es así? →
 * Por qué no son las otras → Cómo se interconecta → Clave visual →
 * Posible confusión → Clave para recordar → Correlación clínica.
 * Interconexión, clave visual y correlación clínica se derivan de la
 * unidad/sistema cuando la pregunta no trae texto propio (mejora sobre la
 * referencia, que repetía el mismo texto en cada pregunta de la unidad).
 */
export function layersOf(q: Question): Layer[] {
  const out: Layer[] = [];
  const unit = q.unitId ? UNIT_MAP[q.unitId] : undefined;
  const sid = unit?.systemId ?? QUESTION_SYSTEM[q.id];
  const sys = sid ? SYSTEM_MAP[sid] : undefined;

  out.push({
    label: "Explicación",
    text: q.explanation,
    tone: "normal",
    icon: BookOpen,
  });
  if (q.simple)
    out.push({
      label: "En simple",
      text: q.simple,
      tone: "normal",
      icon: MessageCircle,
    });
  if (q.mechanism)
    out.push({
      label: "Funcionamiento completo",
      text: q.mechanism,
      tone: "normal",
      icon: Cog,
    });
  if (q.why)
    out.push({
      label: "¿Por qué es así?",
      text: q.why,
      tone: "normal",
      icon: Lightbulb,
    });
  if (q.whyNot)
    out.push({
      label: "Por qué no son las otras",
      text: q.whyNot,
      tone: "normal",
      icon: CircleX,
    });
  const connectsText =
    q.connects ??
    (unit?.corr?.length
      ? `Esta unidad se conecta con: ${unit.corr.map((c) => c.label).join(" · ")}. En esos temas verás la misma estructura o mecanismo desde otro ángulo.`
      : undefined);
  if (connectsText)
    out.push({
      label: "Cómo se interconecta",
      text: connectsText,
      tone: "normal",
      icon: Link2,
    });
  const visual = visualOf(q);
  if (visual)
    out.push({
      label: "Clave visual",
      text: visual,
      tone: "normal",
      icon: Eye,
    });
  if (q.trap)
    out.push({
      label: "Posible confusión",
      text: q.trap,
      tone: "warn",
      icon: ShieldAlert,
    });
  if (q.keyPoint)
    out.push({
      label: "Clave para recordar",
      text: q.keyPoint,
      tone: "normal",
      icon: Target,
    });
  const clinical =
    q.clinical ?? unit?.knowledge.clinical ?? sys?.guide?.clinical;
  if (clinical)
    out.push({
      label: "Correlación clínica",
      text: clinical,
      tone: "normal",
      icon: Stethoscope,
    });
  return out;
}
