# AGENTS.md — SOMA (soma-med)

Contexto para agentes que continúen este proyecto. Léelo antes de tocar código.

## Qué es

SOMA — Atlas vivo del cuerpo humano: app web **local-first** para estudiar medicina (anatomía, histología, fisiología, clínica) con 12 sistemas, 25 unidades del curso de histología y un atlas de 370 láminas. Prototipo v0.1 (2026-12-17) y **v0.2 (2026-12-18)** creados con las skills `proyecto-desde-cero` y `oportunidades-proyecto`.

**v0.3 (2026-12-18):** casos clínicos (`src/data/cases.ts` + pestaña «Caso clínico» y `src/views/ClinicalCaseView.tsx`), diagramas SVG por sistema (`src/components/diagrams/SystemDiagram.tsx`, hero de la pestaña Guía), búsqueda global `Ctrl+K` (`src/components/CommandPalette.tsx` montada en `Layout`), exportación a Anki (.txt TSV) en Progreso, y **PWA instalable publicada** en <https://mario-cano30.github.io/soma-med/> (repo público `Mario-Cano30/soma-med`, GitHub Pages vía `.github/workflows/pages.yml`, base `/soma-med/` con `BASE_PATH` + `src/lib/asset.ts`; SW en `public/sw.js` registrado solo en producción desde `main.tsx`).

**v0.4 (2026-12-18) en adelante:** la explicación de CADA pregunta se completa con `src/data/enhance/<sistema>.ts` (`BOOST: Record<string, QuestionBoost>`, 520 entradas en 12 archivos), aplicada al final de la cadena por `enhanceQuestion` (`src/data/question-enhance.ts`, importado por `index.ts` y `unidades.ts`). `QuestionBoost` permite sobrescribir `explanation/simple/why/trap/source` y añadir `mechanism, whyNot, connects, visual, keyPoint, clinical`. La UI la unifica `FeedbackLayers` en `QuizRunner` (quiz y resultados) leyendo `layersOf(q)` (`src/lib/explain.ts`), que deriva interconexión de `unit.corr`, clave visual del atlas de la unidad y correlación clínica de unidad/sistema cuando la pregunta no las trae. Para añadir contenido a una pregunta: edita su archivo `enhance/<sistema>.ts`. Regla: descartar distractores por CONTENIDO (las opciones se barajan en la UI), nunca por letra.

**v0.4.1 (2026-12-18):** más contenido sobre el mismo motor: preguntas nuevas en `src/data/questions-extra.ts` (`EXTRA_QUESTIONS`, aplicadas en `src/data/index.ts` y validadas por `scripts/validate-data.mjs` como `questionsExtra`), casos adicionales en `src/data/cases-extra.ts` combinados por `CASES_BY_SYSTEM` (selector en `ClinicalCaseView`), y diagramas por unidad en `src/components/diagrams/UnitDiagram.tsx` (25 esquemas, hero de `Unidad`). Regla de estilo mantenida: las etiquetas SVG llevan `stroke="none"`.

**Bug corregido en v0.4:** `#/quiz/u-<número>` y `#/repaso/u-<número>` caían en silencio al quiz mixto porque solo aceptaban el slug; ahora ambos usan `findUnit` (número 1–25 o slug).

## Comandos

| Comando | Uso |
|---|---|
| `npm run dev` | Dev server Vite — **puerto 5199** (`vite.config.ts`, `strictPort: false`; 5173 lo usa otro proyecto) |
| `npm run build` | `tsc -b` + build → `dist/` (~34.6 MB con imágenes; JS ~1.65 MB / 448 KB gzip, sin warning de chunk) |
| `npm run verify` | `typecheck` + `lint` + `validate` — **correr siempre antes de decir listo** |
| `npm run validate` | `node scripts/validate-data.mjs` (integridad del contenido: sistemas, unidades, atlas, imágenes existentes) |
| `npm run lint` | `oxlint` (`.oxlintrc.json`) — mantener en 0 avisos |

## Stack y restricciones del tsconfig

- Vite 8 + React 19 + TypeScript ~7 + Tailwind v4 (`@tailwindcss/vite`) + lucide-react + `@fontsource-variable/inter` / `fraunces`. **Sin backend, sin router externo, sin gestor de estado** (hash router propio + Context).
- `tsconfig.app.json`: `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax` (usa `import type`), `erasableSyntaxOnly` (nada de enums/namespaces/param properties). Un import sin usar rompe `tsc -b`.
- Los archivos escritos con la herramienta `write` se auto-formatean (prettier): **relee antes de editar** con `edit`.
- `src/App.css` y `src/assets/*` se eliminaron (plantilla Vite); no re-importarlos.
- **Imports en `src/data`**: los módulos que importan otros archivos de datos usan extensión `.ts` explícita (`from "./merge.ts"`, `from "./celular.extra.ts"`) para que `scripts/validate-data.mjs` (Node ESM + type-stripping) los resuelva. Mantén esa convención.

## Arquitectura

- `src/App.tsx`: router por hash (`useHashRoute` en `src/lib/router.ts`) → `section = parts[0]`, `param = decodeURIComponent(parts[1])`. Rutas (`ViewId` en `types.ts`): `inicio`, `sistemas`, `sistema/<id>`, `unidades`, `unidad/<n|slug>`, `atlas`, `practicar`, `simulacro`, `identificacion`, `quiz/<target>`, `repaso[/<scope>]`, `progreso`, `biblioteca`. `QuizView` lleva `key={param}` para reiniciar la sesión al cambiar de objetivo. Scroll-to-top en cambio de ruta.
- `quiz/<target>` (`src/lib/quiz.ts` → `buildQuiz`): `u-<slug-unidad>` → todas las preguntas de la unidad; `<sistema>` → muestra de hasta 20; `examen` → 20 de todo SOMA; `mixto` → 10 de todo SOMA. `prepareItem(q)` **baraja las 4 opciones en cada sesión** (el índice `answer` de los datos no sesga el orden mostrado; la distribución cruda de `answer` no importa).
- `repaso/<scope>` (`Review.tsx`): sin param = todo; `<sistema>`; `u-<slug-unidad>`. Cola = vencidas + hasta 12 nuevas. Atajos: espacio = voltear, 1–4 = calificar.
- `src/lib/store.tsx` (`StoreProvider`, `useStore`): única fuente de verdad del `Progress`; persiste en `localStorage` con `saveProgress` (clave `soma.v1`). Acciones: `recordAnswer`, `recordExam`, `gradeCard`, `setDailyGoal`, `visitSystem`, `resetAll`, `importData`, `exportData`. `normalizeProgress` sanea datos viejos/importados. El progreso es compatible con v0.1 (misma forma).
- `src/lib/srs.ts`: SM-2 simplificado. Grados `1 Otra vez · 3 Difícil · 4 Bien · 5 Fácil` (`GRADES`, `previewInterval`). reps 1 → 1 día, reps 2 → 6 días, luego `round(interval × ease)`; fallo = reset; ease 1.3–2.8; máx 365 días. `isDue(card, todayISO())`.
- `src/lib/progress.ts`: `levelInfo` (nivel = floor(xp/200)+1), `effectiveStreak`, `answeredToday`, `subjectStats`, `systemStats`, `globalStats`, `dueCount`, `freshCount`, `overallMastery`.
- `src/lib/dates.ts`: todo en fechas locales ISO (`YYYY-MM-DD`) con helpers propios — no usar `toISOString().slice(0,10)` para el día local.
- `src/lib/prefs.ts`: `usePrefs()` → tema `light` (papel, por defecto) / `dark` (noche) y escala de letra 0–3. Persiste en `soma.theme` / `soma.scale` (claves separadas del progreso) y setea `data-theme` / `data-scale` en `<html>`. `index.html` tiene un script inline que aplica ambas antes del primer pintado (evita flash).
- `src/lib/explain.ts`: `Layer` y `layersOf(q)` → capas de explicación de una pregunta (En simple · Por qué · Trampa) a partir de `simple/why/trap/explanation`. `src/lib/format.ts`: `formatSeconds`, `pct`.
- Componentes: `Layout` (sidebar escritorio + top bar y bottom nav móvil; prop `active`; toggle tema y A−/A+ en la barra superior), `BodyMap` (SVG con 12 hotspots), `QuizRunner` (motor de sesión), `Lightbox` (`LightboxItem`: visor ampliado con teclado — Esc cierra — y navegación), `Ring`, `ProgressBar`, `SubjectBadge`, `SystemGlyph`.
- `QuizRunner` props: `items, kind:"practice"|"exam", label, labelIcon?, accent?, backHref, backLabel?, timeLimitSec?, perQuestionSec?, recordAsExam?, onFinish?, onRetry?, retryLabel?, bigImages?`. Opciones con clase `.opt` (+ `.opt-idle/.opt-correct/.opt-wrong/.opt-dim/.opt-chosen`), feedback `.fb-good`/`.fb-bad`/`.fb-warn`, botón `Siguiente` / `Ver resultados` / `Terminar`; en modo examen hay `Anterior` y no se revela la respuesta hasta el final. Los refs para temporizadores se sincronizan en `useEffect` (no en render) para no disparar el lint `react(purity/refs)`.
- Vistas en `src/views/`:
  - `Home` (hero + práctica de hoy + sistemas destacados + curso de histología + perla del día + atajos)
  - `Systems` (BodyMap + grid)
  - `SystemDetail` (tabs: Guía · Conceptos · Fisiología · Clínica · Caso clínico · Unidades · Atlas · Practicar; `visitSystem` en efecto; lightbox en el atlas del sistema)
  - `Unidades` (tabs: Unidades · Ruta de estudio · Conexiones · Mnemotecnia · Tablas)
  - `Unidad` (teoría `knowledge` + fisiología + preguntas + tarjetas + atlas + preguntas abiertas)
  - `Atlas` (filtros por sistema / tipo / origen, búsqueda, grid de láminas + `Lightbox`)
  - `Practicar` (hub de práctica)
  - `Simulacro` (config: alcance todo/sistema, 15/25/40 preguntas, 60 s por pregunta → `QuizRunner` examen con `timeLimitSec`, `recordAsExam`, `onRetry` para reconfigurar)
  - `Identificacion` (ronda de 10 preguntas con imagen, `perQuestionSec=15`, `bigImages`; usa `IMAGE_QUESTIONS`)
  - `Quiz` (`QuizView` wrapper con `key` → `QuizRunner` práctica)
  - `Review` (`ReviewView` + `ReviewSession`, scopes todo/sistema/`u-<slug>`)
  - `ProgressView` (export/import/reset)
  - `Library`

## Contenido

- **12 sistemas** en `src/data/systems/` (export nombrado = nombre de archivo): `celular`, `musculoesqueletico`, `tegumentario`, `sangre-inmune`, `cardiovascular`, `respiratorio`, `digestivo`, `urinario`, `nervioso`, `endocrino`, `reproductor`, `sentidos`. Ojo: archivo `sangre-inmune.ts` → export `sangreInmune`, `id: "sangre-inmune"`.
- **Patrón de ampliación (v0.2)**: cada `<sistema>.ts` envuelve su objeto base con `withExtra({...}, <sistema>Extra)` importado de `./<sistema>.extra.ts`. `merge.ts` define `SystemExtra = Partial<Pick<SystemModule, "guide"|"physiology"|"mnemonics"|"anatomia"|"histologia"|"fisiologia"|"clinical"|"questions"|"flashcards">>` y `withExtra` (concatena arrays; `guide`/`physiology` solo reemplazan si están presentes). Para añadir contenido, edita el `.extra.ts` (no hace falta tocar la base). Si algún día se reescribe un archivo base, conserva el import con `.ts` y el wrapper.
- Totales actuales (los reporta `npm run validate`): 12 sistemas · 25 unidades · 173 conceptos · 83 perlas · **520 preguntas** (192 base + 328 de unidades; 254 con imagen) · **294 tarjetas** (144 base + 150 de unidades) · **370 láminas** (67 de unidades + 303 de libros: Ross 137, Moore 112, Guyton 54) · 5 niveles de ruta · 8 cadenas de correlación · 12 mnemotecnias del curso + 49 por sistema · 8 tablas comparativas · 12 casos clínicos integradores (3 pasos c/u) en `src/data/cases.ts` (`CASES`, `CASE_BY_SYSTEM`).
- Preguntas: 4 opciones (`answer` 0–3), `explanation`, `source`, opcional `level` (`repaso|examen|clinico`), `simple/why/trap` (capas), `images[]`, `unitId`. Tarjetas: `front, back, source, detail?, image?, imageAlt?, unitId?`. Concepto: `term, essential, detail?, source?, why?, how?, trap?`. `SystemGuide`: `title?, what, why, how, traps, keyRule?, clinical?`.
- **Unidades**: `src/data/units.data.ts` guarda datos crudos (`UNITS_RAW`, `STUDY_PATH_RAW`, `CORRELATION_CHAINS_RAW`, `MNEMONICS_RAW`, `COMPARE_TABLES_RAW`; la primera línea es `export const UNITS_RAW: unknown = [` para evitar el blowup de tipos literales). `src/data/unidades.ts` los tipa y exporta `UNITS`, `UNIT_MAP`, `UNITS_BY_SYSTEM`, `UNIT_QUESTIONS`, `UNIT_FLASHCARDS`, `UNIT_ATLAS`, `STUDY_PATH`, `CORRELATION_CHAINS`, `MNEMONICS`, `COMPARE_TABLES`, `findUnit(key)` (acepta slug o número 1–25). Unidades 1–25 (ids: 1 `membrana-transporte` … 25 `vesicula-biliar`). Cada unidad: `knowledge` (Qué/Por qué/Cómo/Trampas/Regla clínica), `simple`, `physiology`, `questions`, `flashcards`, `atlas` (kinds `esquema` 17 / `micrografia` 50), `open[]`, `corr?`.
- `src/data/index.ts` deriva `SYSTEMS` (base + preguntas/tarjetas de sus unidades ya sumadas), `SYSTEM_MAP`, `SYSTEM_ACCENTS`, `accentOf`, `ALL_QUESTIONS`, `ALL_FLASHCARDS`, `QUESTION_MAP`, `QUESTION_SYSTEM`, `FLASHCARD_SYSTEM`, `QUESTION_UNIT`, `IMAGE_QUESTIONS`, `ATLAS_EXTRA`, `ATLAS`, `SYSTEM_COUNTS`, `unitsOf`.
- **Atlas**: `public/media/ejemplo/img-001…452.jpg` (curso importado, 452 imágenes) + `public/atlas/{ross,moore,guyton}/` (303 figuras, 27.5 MB) descritas en `src/data/atlas-extra.data.ts` (`ATLAS_EXTRA_RAW`). Se regenera con `python scripts/atlas-curate.py` (PyMuPDF sobre `C:\OPENCODE\libros`; manifiestos temporales en `%TEMP%\opencode\atlas-*.json`). **No modificar ni copiar los PDFs de `C:\OPENCODE\libros`**.
- `src/data/books.ts`: `BOOKS` con el índice real (capítulo + página) extraído con PyMuPDF de los PDFs de `C:\OPENCODE\libros`.
- Tras cambiar contenido: `npm run validate` debe dar **0 errores y 0 avisos**. El validador revisa ids únicos, 4 opciones no repetidas, `answer` válido, fuentes, imágenes existentes en `public/`, cobertura por materia, etc.
- `scripts/atlas-curate.py` y `validate-data.mjs` son las dos únicas herramientas fuera de `src/`; no hay tests unitarios (verificación = `npm run verify` + navegador).

## Diseño

- Tokens en `src/index.css`: tema claro **papel** por defecto y **noche** con `html[data-theme="dark"]`; `@theme inline` con `bg, bg2, surface, surface2, ink, ink2, ink3, line, linestrong, accent, accentstrong, accentink, accentsoft, gold, good, goodsoft, bad, badsoft, warn, warnsoft`, variables `--sys-<sistema>` y `--subj-<materia>`. Escala de letra con `html[data-scale="0..3"]`.
- Clases utilitarias propias: `.card, .card-soft, .card-link, .btn, .btn-primary, .btn-outline, .btn-ghost, .btn-sm, .icon-btn, .chip, .chip-active, .kicker, .tab-btn, .kbd, .plate, .plate-zoom, .prose-p, .label-xs, .num, .paper-grid, .paper-grid-fade, .dot-grid, .no-scrollbar, .opt*, .fb-good, .fb-bad, .fb-warn, .prose-block p`; flip 3D `.flip-scene/.flip-inner/.flipped/.flip-face/.flip-back`; animaciones `fade-up, pop, pulse-soft, shake, slide-up`.
- **Ojo con `.paper-grid` vs `.paper-grid-fade`**: `.paper-grid` es solo fondo; `.paper-grid-fade` añade máscara radial (se desvanece hacia los bordes) y **solo debe usarse en capas decorativas** (p. ej. el halo del hero de `Home`). Poner `.paper-grid-fade` en un contenedor de contenido desvanece el texto (bug corregido en v0.2).
- Tipografías: `font-display` Fraunces (títulos) e Inter (texto). Materias: `--subj-anatomia`, `--subj-histologia`, `--subj-fisiologia`, `--subj-clinica`; acento por sistema en `SYSTEM_ACCENTS`.
- Móvil: sin scroll horizontal a 390 px (verificado en 13 rutas; usar `grid-cols-1` explícito en grids con `sm:/lg:grid-cols-*` dentro de columnas flex/grid para evitar que el `min-content` ensanche la pista). Español MX en toda la UI.

## Verificación e higiene

- Evidencia en `docs/evidencia/`: `01…12` = v0.1; `v2-01…v2-29` = v0.2 (inicio, sistemas, sistema guía/fisiología, unidades + ruta, unidad, atlas + lightbox + filtro, practicar, simulacro config/pregunta/resultados, identificación, repaso, progreso, biblioteca, quiz respuesta/resultados, tema noche ×3, móvil ×5).
- Al verificar UI: dev server (`http://localhost:5199`) + Playwright MCP; si la pestaña queda en segundo plano los clicks de Playwright pueden expirar — usa `browser_evaluate` con `el.click()`. Capturas con `filename` relativo a la raíz del workspace (`soma-med/docs/evidencia/<n>.png`) y `scale: "css"`.
- Datos de prueba del navegador: al terminar la verificación, *Progreso → Reiniciar progreso* (deja `soma.v1` en cero). El último estado dejado es limpio (xp 0, tema `light`, escala 0).
- Backlog vivo: `OPORTUNIDADES.md` (seguir la skill `oportunidades-proyecto` para agregar ideas con score de encaje).
- No hay `.git` en `soma-med` todavía: `git init` + primer commit solo con permiso del usuario. `INVENTARIO-REPOS.md` (raíz de `C:\OPENCODE`) tiene la fila de este proyecto; editarlo añadiendo, sin reescribir.
