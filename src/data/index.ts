import type {
  AtlasPlate,
  Flashcard,
  Question,
  SystemModule,
  UnitModule,
} from "../types";
import { celular } from "./systems/celular";
import { musculoesqueletico } from "./systems/musculoesqueletico";
import { tegumentario } from "./systems/tegumentario";
import { sangreInmune } from "./systems/sangre-inmune";
import { cardiovascular } from "./systems/cardiovascular";
import { respiratorio } from "./systems/respiratorio";
import { digestivo } from "./systems/digestivo";
import { urinario } from "./systems/urinario";
import { nervioso } from "./systems/nervioso";
import { endocrino } from "./systems/endocrino";
import { reproductor } from "./systems/reproductor";
import { sentidos } from "./systems/sentidos";
import { UNITS, UNITS_BY_SYSTEM, UNIT_ATLAS } from "./unidades";
import { ATLAS_EXTRA_RAW } from "./atlas-extra.data";
import { asset } from "../lib/asset";
import { enhanceQuestion } from "./question-enhance";
import { EXTRA_QUESTIONS } from "./questions-extra";

/** Módulos base escritos a mano (6 sistemas por grupo + extras). */
const BASE_SYSTEMS: SystemModule[] = [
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
];

/** Sistemas con su banco ampliado: base + preguntas y tarjetas de sus unidades. */
export const SYSTEMS: SystemModule[] = BASE_SYSTEMS.map((s) => {
  const units = UNITS_BY_SYSTEM[s.id] ?? [];
  return {
    ...s,
    questions: [
      ...s.questions,
      ...units.flatMap((u) => u.questions),
      ...(EXTRA_QUESTIONS[s.id] ?? []),
    ].map((q) =>
      enhanceQuestion(
        q.images
          ? {
              ...q,
              images: q.images.map((im) => ({ ...im, src: asset(im.src) })),
            }
          : q,
      ),
    ),
    flashcards: [...s.flashcards, ...units.flatMap((u) => u.flashcards)].map(
      (f) => (f.image ? { ...f, image: asset(f.image) } : f),
    ),
  };
});

export const SYSTEM_MAP: Record<string, SystemModule> = Object.fromEntries(
  SYSTEMS.map((s) => [s.id, s]),
);

/** Color de acento por sistema (variable CSS que cambia con el tema). */
export const SYSTEM_ACCENTS: Record<string, string> = {
  celular: "var(--sys-celular)",
  musculoesqueletico: "var(--sys-musculoesqueletico)",
  tegumentario: "var(--sys-tegumentario)",
  "sangre-inmune": "var(--sys-sangre-inmune)",
  cardiovascular: "var(--sys-cardiovascular)",
  respiratorio: "var(--sys-respiratorio)",
  digestivo: "var(--sys-digestivo)",
  urinario: "var(--sys-urinario)",
  nervioso: "var(--sys-nervioso)",
  endocrino: "var(--sys-endocrino)",
  reproductor: "var(--sys-reproductor)",
  sentidos: "var(--sys-sentidos)",
};

export function accentOf(systemId: string): string {
  return SYSTEM_ACCENTS[systemId] ?? "var(--accent)";
}

export const ALL_QUESTIONS: Question[] = SYSTEMS.flatMap((s) => s.questions);
export const ALL_FLASHCARDS: Flashcard[] = SYSTEMS.flatMap((s) => s.flashcards);

export const QUESTION_MAP: Record<string, Question> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q]),
);

/** Sistema al que pertenece una pregunta. */
export const QUESTION_SYSTEM: Record<string, string> = Object.fromEntries(
  SYSTEMS.flatMap((s) => s.questions.map((q) => [q.id, s.id] as const)),
);

/** Sistema al que pertenece una tarjeta. */
export const FLASHCARD_SYSTEM: Record<string, string> = Object.fromEntries(
  SYSTEMS.flatMap((s) => s.flashcards.map((f) => [f.id, s.id] as const)),
);

/** Unidad (curso de histología) de cada pregunta; undefined si es del banco base. */
export const QUESTION_UNIT: Record<string, string> = Object.fromEntries(
  ALL_QUESTIONS.filter((q) => q.unitId).map((q) => [q.id, q.unitId as string]),
);

/** Preguntas que traen al menos una imagen (para identificación rápida). */
export const IMAGE_QUESTIONS: Question[] = ALL_QUESTIONS.filter(
  (q) => (q.images?.length ?? 0) > 0,
);

/** Atlas: láminas del curso (67) + figuras extraídas de los libros. */
export const ATLAS_EXTRA: AtlasPlate[] = ATLAS_EXTRA_RAW.map((p) => ({
  ...p,
  image: asset(p.image),
}));
export const ATLAS: AtlasPlate[] = [...UNIT_ATLAS, ...ATLAS_EXTRA];

export const SYSTEM_COUNTS = {
  systems: SYSTEMS.length,
  concepts: SYSTEMS.reduce(
    (n, s) => n + s.anatomia.length + s.histologia.length + s.fisiologia.length,
    0,
  ),
  questions: ALL_QUESTIONS.length,
  flashcards: ALL_FLASHCARDS.length,
  pearls: SYSTEMS.reduce((n, s) => n + s.clinical.length, 0),
  units: UNITS.length,
  atlas: ATLAS.length,
  atlasLibro: ATLAS_EXTRA.length,
  imageQuestions: IMAGE_QUESTIONS.length,
};

/** Unidades de un sistema (curso de histología). */
export function unitsOf(systemId: string): UnitModule[] {
  return UNITS_BY_SYSTEM[systemId] ?? [];
}

export type { AtlasPlate };
