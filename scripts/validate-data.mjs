// Validación de integridad del contenido médico de SOMA.
// Uso: node scripts/validate-data.mjs   (Node 24 ejecuta .ts con type stripping)
import { pathToFileURL } from "node:url";
import { existsSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const dir = path.resolve("src/data/systems");
const FILES = [
  "celular.ts",
  "musculoesqueletico.ts",
  "tegumentario.ts",
  "sangre-inmune.ts",
  "cardiovascular.ts",
  "respiratorio.ts",
  "digestivo.ts",
  "urinario.ts",
  "nervioso.ts",
  "endocrino.ts",
  "reproductor.ts",
  "sentidos.ts",
];

const SUBJECTS = new Set(["anatomia", "histologia", "fisiologia", "clinica"]);
const LEVELS = new Set(["repaso", "examen", "clinico"]);
const errors = [];
const warnings = [];
const seenQ = new Set();
const seenF = new Set();
const seenSystem = new Set();
const seenUnit = new Set();
const totals = {
  concepts: 0,
  pearls: 0,
  questionsBase: 0,
  questionsUnits: 0,
  flashcardsBase: 0,
  flashcardsUnits: 0,
  atlas: 0,
};
const answerDist = [0, 0, 0, 0];
const perSystem = {};

function checkQuestion(tag, q, bucket) {
  if (seenQ.has(q.id)) errors.push(`${tag}: id de pregunta duplicado ${q.id}`);
  seenQ.add(q.id);
  bucket.questions += 1;
  if (!SUBJECTS.has(q.subject))
    errors.push(`${tag}: ${q.id} subject inválido (${q.subject})`);
  if (!q.q || !q.explanation)
    errors.push(`${tag}: ${q.id} sin enunciado o explicación`);
  if (!Array.isArray(q.options) || q.options.length !== 4) {
    errors.push(`${tag}: ${q.id} no tiene 4 opciones`);
  } else {
    if (new Set(q.options).size !== 4)
      errors.push(`${tag}: ${q.id} opciones repetidas`);
    if (q.options.some((o) => typeof o !== "string" || !o.trim()))
      errors.push(`${tag}: ${q.id} opción vacía`);
    const prefixed = q.options.filter((o) => /^[a-dA-D]\)\s/.test(o)).length;
    if (prefixed > 0)
      warnings.push(`${tag}: ${q.id} opciones con prefijo a)/b)…`);
  }
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3)
    errors.push(`${tag}: ${q.id} answer inválido (${q.answer})`);
  else answerDist[q.answer] += 1;
  if (q.level && !LEVELS.has(q.level))
    errors.push(`${tag}: ${q.id} level inválido (${q.level})`);
  if (!q.source) warnings.push(`${tag}: ${q.id} sin fuente`);
  if (/\*\*|###|`/.test(q.q + q.options.join(" ")))
    warnings.push(`${tag}: ${q.id} con markdown en el texto`);
  for (const im of q.images ?? []) {
    if (!im.src) errors.push(`${tag}: ${q.id} imagen sin src`);
    else if (
      im.src.startsWith("/") &&
      !existsSync(path.join(root, "public", im.src))
    )
      errors.push(`${tag}: ${q.id} imagen inexistente ${im.src}`);
  }
}

function checkFlashcard(tag, f, bucket) {
  if (seenF.has(f.id)) errors.push(`${tag}: id de tarjeta duplicado ${f.id}`);
  seenF.add(f.id);
  bucket.flashcards += 1;
  if (!f.front || !f.back) errors.push(`${tag}: ${f.id} incompleta`);
  if (!SUBJECTS.has(f.subject))
    errors.push(`${tag}: ${f.id} subject inválido (${f.subject})`);
  if (!f.source) warnings.push(`${tag}: ${f.id} sin fuente`);
  if (
    f.image &&
    f.image.startsWith("/") &&
    !existsSync(path.join(root, "public", f.image))
  ) {
    errors.push(`${tag}: ${f.id} imagen inexistente ${f.image}`);
  }
}

for (const file of FILES) {
  const mod = await import(pathToFileURL(path.join(dir, file)).href);
  const exports = Object.keys(mod).filter((k) => k !== "default");
  if (exports.length !== 1)
    errors.push(`${file}: se esperaba 1 export, hay ${exports.join(",")}`);
  const sys = mod[exports[0]];
  if (!sys || typeof sys !== "object") {
    errors.push(`${file}: export inválido`);
    continue;
  }
  const tag = `${file} (${sys.id})`;
  if (seenSystem.has(sys.id)) errors.push(`${tag}: id de sistema duplicado`);
  seenSystem.add(sys.id);
  perSystem[sys.id] = { questions: 0, flashcards: 0 };
  const bucket = perSystem[sys.id];
  for (const k of ["id", "name", "short", "emoji", "tagline"]) {
    if (typeof sys[k] !== "string" || !sys[k].trim())
      errors.push(`${tag}: falta ${k}`);
  }
  if (
    !Array.isArray(sys.anatomia) ||
    !Array.isArray(sys.histologia) ||
    !Array.isArray(sys.fisiologia)
  ) {
    errors.push(`${tag}: faltan arreglos de conceptos`);
    continue;
  }
  const cc =
    sys.anatomia.length + sys.histologia.length + sys.fisiologia.length;
  totals.concepts += cc;
  for (const [groupName, group] of [
    ["anatomia", sys.anatomia],
    ["histologia", sys.histologia],
    ["fisiologia", sys.fisiologia],
  ]) {
    if (group.length < 3)
      warnings.push(
        `${tag}: ${groupName} tiene solo ${group.length} conceptos`,
      );
    for (const c of group) {
      if (!c.term || !c.essential)
        errors.push(`${tag}: concepto incompleto en ${groupName}`);
      if (!c.source) warnings.push(`${tag}: concepto «${c.term}» sin fuente`);
      if (
        /\*\*|###|`/.test(
          c.essential +
            (c.detail ?? "") +
            (c.why ?? "") +
            (c.how ?? "") +
            (c.trap ?? ""),
        )
      ) {
        warnings.push(`${tag}: markdown en «${c.term}»`);
      }
    }
  }
  if (!Array.isArray(sys.clinical) || sys.clinical.length < 3)
    errors.push(`${tag}: perlas clínicas insuficientes`);
  else totals.pearls += sys.clinical.length;

  if (!Array.isArray(sys.questions) || sys.questions.length < 6) {
    errors.push(
      `${tag}: se esperaban al menos 6 preguntas, hay ${sys.questions?.length}`,
    );
  }
  const subjSeen = new Set();
  for (const q of sys.questions ?? []) {
    checkQuestion(tag, q, bucket);
    subjSeen.add(q.subject);
  }
  for (const req of ["anatomia", "histologia", "fisiologia"]) {
    if (!subjSeen.has(req)) errors.push(`${tag}: ninguna pregunta de ${req}`);
  }
  if (sys.questions && new Set(sys.questions.map((q) => q.answer)).size === 1) {
    warnings.push(`${tag}: todas las respuestas en la misma posición`);
  }
  totals.questionsBase += (sys.questions ?? []).length;

  if (!Array.isArray(sys.flashcards) || sys.flashcards.length < 6) {
    errors.push(
      `${tag}: se esperaban al menos 6 tarjetas, hay ${sys.flashcards?.length}`,
    );
  }
  for (const f of sys.flashcards ?? []) checkFlashcard(tag, f, bucket);
  totals.flashcardsBase += (sys.flashcards ?? []).length;

  if (!sys.guide) warnings.push(`${tag}: sin guía de estudio (guide)`);
  else {
    for (const k of ["what", "why", "how", "traps"]) {
      if (typeof sys.guide[k] !== "string" || sys.guide[k].trim().length < 20)
        errors.push(`${tag}: guide.${k} vacío o muy corto`);
    }
  }
  if (!sys.physiology)
    warnings.push(`${tag}: sin fisiología integradora (physiology)`);
  if (!sys.mnemonics || sys.mnemonics.length === 0)
    warnings.push(`${tag}: sin mnemotecnias`);
}

// Unidades importadas del curso de histología
const unitsMod = await import(
  pathToFileURL(path.join(root, "src/data/units.data.ts")).href
);
const units = unitsMod.UNITS_RAW;
if (!Array.isArray(units) || units.length !== 25) {
  errors.push(
    `units.data: se esperaban 25 unidades, hay ${Array.isArray(units) ? units.length : typeof units}`,
  );
} else {
  for (const u of units) {
    if (seenUnit.has(u.id)) errors.push(`unidad duplicada ${u.id}`);
    seenUnit.add(u.id);
    const tag = `unidad ${u.n} (${u.id})`;
    if (!perSystem[u.systemId])
      errors.push(`${tag}: systemId inválido ${u.systemId}`);
    if (
      !u.knowledge?.what ||
      !u.knowledge?.why ||
      !u.knowledge?.how ||
      !u.knowledge?.traps
    )
      errors.push(`${tag}: knowledge incompleto`);
    const bucket = perSystem[u.systemId] ?? { questions: 0, flashcards: 0 };
    for (const q of u.questions ?? []) {
      checkQuestion(tag, q, bucket);
      totals.questionsUnits += 1;
    }
    for (const f of u.flashcards ?? []) {
      checkFlashcard(tag, f, bucket);
      totals.flashcardsUnits += 1;
    }
    for (const a of u.atlas ?? []) {
      totals.atlas += 1;
      if (!a.image) errors.push(`${tag}: lámina sin imagen (${a.title})`);
      else if (
        a.image.startsWith("/") &&
        !existsSync(path.join(root, "public", a.image))
      )
        errors.push(`${tag}: lámina con imagen inexistente ${a.image}`);
    }
  }
}

// Atlas extraído de los PDFs (opcional si aún no existe)
const atlasPath = path.join(root, "src/data/atlas-extra.data.ts");
if (existsSync(atlasPath)) {
  const m = await import(pathToFileURL(atlasPath).href);
  const plates = m.ATLAS_EXTRA_RAW ?? [];
  for (const a of plates) {
    totals.atlas += 1;
    if (!a.image) errors.push(`atlas-extra: lámina sin imagen (${a.title})`);
    else if (
      a.image.startsWith("/") &&
      !existsSync(path.join(root, "public", a.image))
    )
      errors.push(`atlas-extra: imagen inexistente ${a.image}`);
    if (a.systemId && !perSystem[a.systemId])
      errors.push(`atlas-extra: systemId inválido ${a.systemId} en ${a.id}`);
  }
}

// Preguntas nuevas por sistema (questions-extra.ts): mismas reglas que las del banco.
const extraPath = path.join(root, "src/data/questions-extra.ts");
if (existsSync(extraPath)) {
  const m = await import(pathToFileURL(extraPath).href);
  const extras = m.EXTRA_QUESTIONS ?? {};
  for (const [sysId, qs] of Object.entries(extras)) {
    if (!perSystem[sysId])
      errors.push(`questions-extra: sistema inválido ${sysId}`);
    const bucket = perSystem[sysId] ?? { questions: 0, flashcards: 0 };
    for (const q of qs) {
      checkQuestion(`extra ${sysId}`, q, bucket);
      totals.questionsExtra = (totals.questionsExtra ?? 0) + 1;
    }
  }
}

console.log(
  "Sistemas:",
  seenSystem.size,
  "/ 12 · Unidades:",
  seenUnit.size,
  "/ 25",
);
console.log("Totales:", totals);
console.log(
  "Preguntas por sistema (base):",
  JSON.stringify(
    Object.fromEntries(
      Object.entries(perSystem).map(([k, v]) => [
        k,
        v.questions + v.flashcards,
      ]),
    ),
  ),
);
console.log("Distribución de respuestas correctas (A,B,C,D):", answerDist);
console.log("Errores:", errors.length);
for (const e of errors) console.log("  ✗", e);
console.log("Avisos:", warnings.length);
for (const w of warnings.slice(0, 40)) console.log("  !", w);
if (warnings.length > 40)
  console.log(`  … y ${warnings.length - 40} avisos más`);
if (errors.length > 0) process.exit(1);
