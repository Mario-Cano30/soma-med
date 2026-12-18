import type { SystemModule } from "../../types";

/** Contenido ampliado de un sistema (guía, fisiología, mnemotecnias y extras). */
export type SystemExtra = Partial<
  Pick<
    SystemModule,
    | "guide"
    | "physiology"
    | "mnemonics"
    | "anatomia"
    | "histologia"
    | "fisiologia"
    | "clinical"
    | "questions"
    | "flashcards"
  >
>;

/** Fusiona el banco base de un sistema con su contenido ampliado. */
export function withExtra(
  base: SystemModule,
  extra: SystemExtra,
): SystemModule {
  return {
    ...base,
    anatomia: [...base.anatomia, ...(extra.anatomia ?? [])],
    histologia: [...base.histologia, ...(extra.histologia ?? [])],
    fisiologia: [...base.fisiologia, ...(extra.fisiologia ?? [])],
    clinical: [...base.clinical, ...(extra.clinical ?? [])],
    questions: [...base.questions, ...(extra.questions ?? [])],
    flashcards: [...base.flashcards, ...(extra.flashcards ?? [])],
    guide: extra.guide ?? base.guide,
    physiology: extra.physiology ?? base.physiology,
    mnemonics:
      base.mnemonics || extra.mnemonics
        ? [...(base.mnemonics ?? []), ...(extra.mnemonics ?? [])]
        : undefined,
  };
}
