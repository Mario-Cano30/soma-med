import type {
  AtlasPlate,
  CompareTable,
  CorrelationChain,
  Flashcard,
  Mnemonic,
  Question,
  StudyLevel,
  UnitModule,
} from "../types";
import {
  COMPARE_TABLES_RAW,
  CORRELATION_CHAINS_RAW,
  MNEMONICS_RAW,
  STUDY_PATH_RAW,
  UNITS_RAW,
} from "./units.data";
import { asset } from "../lib/asset";
import { enhanceQuestion } from "./question-enhance";

/** Aplica la base de despliegue a todas las rutas de imagen de la unidad. */
function withAssets(u: UnitModule): UnitModule {
  return {
    ...u,
    questions: u.questions.map((q) =>
      enhanceQuestion({
        ...q,
        images: q.images?.map((im) => ({ ...im, src: asset(im.src) })),
      }),
    ),
    flashcards: u.flashcards.map((f) =>
      f.image ? { ...f, image: asset(f.image) } : f,
    ),
    atlas: u.atlas.map((p) => ({ ...p, image: asset(p.image) })),
    open: u.open.map((o) => ({
      ...o,
      images: o.images?.map((im) => ({ ...im, src: asset(im.src) })),
    })),
  };
}

/** Curso "Biología Celular y Tisular": 25 unidades importadas y normalizadas. */
export const UNITS: UnitModule[] = (UNITS_RAW as UnitModule[]).map(withAssets);

export const UNIT_MAP: Record<string, UnitModule> = Object.fromEntries(
  UNITS.map((u) => [u.id, u]),
);

export const UNITS_BY_SYSTEM: Record<string, UnitModule[]> = (() => {
  const out: Record<string, UnitModule[]> = {};
  for (const u of UNITS) (out[u.systemId] ??= []).push(u);
  return out;
})();

export const UNIT_QUESTIONS: Question[] = UNITS.flatMap((u) => u.questions);
export const UNIT_FLASHCARDS: Flashcard[] = UNITS.flatMap((u) => u.flashcards);
export const UNIT_ATLAS: AtlasPlate[] = UNITS.flatMap((u) => u.atlas);

export const STUDY_PATH: StudyLevel[] = STUDY_PATH_RAW as StudyLevel[];
export const CORRELATION_CHAINS: CorrelationChain[] =
  CORRELATION_CHAINS_RAW as CorrelationChain[];
export const MNEMONICS: Mnemonic[] = MNEMONICS_RAW as Mnemonic[];
export const COMPARE_TABLES: CompareTable[] =
  COMPARE_TABLES_RAW as CompareTable[];

/** Busca una unidad por id (slug) o por número (1–25). */
export function findUnit(key: string): UnitModule | undefined {
  if (UNIT_MAP[key]) return UNIT_MAP[key];
  const n = Number(key);
  if (Number.isInteger(n)) return UNITS.find((u) => u.n === n);
  return undefined;
}
