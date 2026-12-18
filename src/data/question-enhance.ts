import type { Question } from "../types";
import { BOOST as cardiovascular } from "./enhance/cardiovascular";
import { BOOST as celular } from "./enhance/celular";
import { BOOST as digestivo } from "./enhance/digestivo";
import { BOOST as endocrino } from "./enhance/endocrino";
import { BOOST as musculoesqueletico } from "./enhance/musculoesqueletico";
import { BOOST as nervioso } from "./enhance/nervioso";
import { BOOST as reproductor } from "./enhance/reproductor";
import { BOOST as respiratorio } from "./enhance/respiratorio";
import { BOOST as sangreInmune } from "./enhance/sangre-inmune";
import { BOOST as sentidos } from "./enhance/sentidos";
import { BOOST as tegumentario } from "./enhance/tegumentario";
import { BOOST as urinario } from "./enhance/urinario";

/** Campos de explicación mejorada por pregunta (estilo referencia, v0.4). */
export interface QuestionBoost {
  explanation?: string;
  simple?: string;
  why?: string;
  trap?: string;
  mechanism?: string;
  whyNot?: string;
  connects?: string;
  visual?: string;
  keyPoint?: string;
  clinical?: string;
  source?: string;
}

export const ENHANCE_ALL: Record<string, QuestionBoost> = Object.assign(
  {},
  celular,
  musculoesqueletico,
  tegumentario,
  sangreInmune,
  cardiovascular,
  respiratorio,
  digestivo,
  urinario,
  nervioso,
  endocrino,
  reproductor,
  sentidos,
);

/** Aplica la mejora de explicación registrada para la pregunta (si existe). */
export function enhanceQuestion(q: Question): Question {
  const b = ENHANCE_ALL[q.id];
  if (!b) return q;
  return { ...q, ...b };
}
