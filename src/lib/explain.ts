import type { Question } from "../types";

export interface Layer {
  label: string;
  text: string;
  tone: "normal" | "warn";
}

/** Explicación en capas: en simple → por qué → trampa → detalle. */
export function layersOf(q: Question): Layer[] {
  const out: Layer[] = [];
  if (q.simple)
    out.push({ label: "En simple", text: q.simple, tone: "normal" });
  if (q.why) out.push({ label: "¿Por qué?", text: q.why, tone: "normal" });
  if (q.trap)
    out.push({ label: "Trampa de examen", text: q.trap, tone: "warn" });
  if (out.length === 0) {
    out.push({ label: "Explicación", text: q.explanation, tone: "normal" });
  } else if (q.explanation) {
    out.push({ label: "Detalle", text: q.explanation, tone: "normal" });
  }
  return out;
}
