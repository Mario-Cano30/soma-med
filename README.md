# SOMA — Atlas vivo del cuerpo humano

App web **local-first** para estudiar **anatomía, histología, fisiología y clínica** con 12 sistemas, 25 unidades del curso de histología y un atlas de 370 láminas. Todo gratis, sin cuentas, sin backend y funcional sin conexión.

🌐 **Versión en línea (instalable):** <https://mario-cano30.github.io/soma-med/> — en el celular: Chrome → menú ⋮ → «Instalar app»; iPhone (Safari) → Compartir → «Agregar a inicio». Funciona sin conexión tras la primera carga.

**v0.4.1 (2026-12-18)** — más contenido: **24 preguntas nuevas** (2 por sistema, con explicación completa, total 544), **24 casos clínicos** (2 por sistema con selector) y **25 diagramas por unidad** de histología (uno por unidad, en su propia página).

**v0.4 (2026-12-18)** — explicaciones completas en las **520 preguntas** (estilo referencia, mejorado): al responder ves Explicación → En simple → Funcionamiento completo → ¿Por qué es así? → **Por qué no son las otras** → Cómo se interconecta → Clave visual → Posible confusión → Clave para recordar → Correlación clínica → fuente, con chips «Conecta con» y enlace a la unidad/sistema. Las mismas capas se muestran en los resultados (antes se veía menos). Etiquetas con iconos en todo el recuadro.

**v0.3 (2026-12-18)** — 12 casos clínicos integradores (uno por sistema), 12 diagramas SVG por sistema, búsqueda global con `Ctrl+K`, exportar tarjetas a Anki y PWA instalable publicada. Sobre la base de la v0.2 (banco ampliado):

| Contenido | Cantidad |
|---|---|
| Sistemas | 12 |
| Unidades del curso de histología | 25 |
| Preguntas de opción múltiple | **520** (192 base + 328 de unidades; 254 traen imagen) |
| Tarjetas de repaso espaciado (SM-2) | **294** (144 base + 150 de unidades) |
| Láminas de atlas | **370** (67 del curso + 303 figuras extraídas de Ross, Moore y Guyton) |
| Conceptos clave (con por qué / cómo / trampa) | 173 |
| Perlas clínicas | 83 |
| Guías de estudio por sistema (Qué · Por qué · Cómo · Trampas) | 12 |
| Ruta de estudio · Cadenas de correlación · Mnemotecnias · Tablas comparativas | 5 · 8 · 12 mapas + 49 por sistema · 8 |
| Explicaciones en capas (En simple · Por qué · Trampa) | 328 preguntas de unidades + mayoría del banco base |
| Casos clínicos integradores (viñeta + 3 pasos de razonamiento) | 12 (uno por sistema) |
| Diagramas SVG por sistema (esquemas anatómicos con etiquetas) | 12 |

- **Costo:** $0 — sin cuentas, sin backend, sin CDN. Funciona sin conexión una vez cargada.
- **Datos:** tu progreso vive en `localStorage` de este navegador (clave `soma.v1`); tema y tamaño de letra en `soma.theme` y `soma.scale`. Exporta/importa respaldo JSON desde *Progreso*.
- **Fuentes:** Ross *Histología* 8.ª ed. · Moore *Anatomía con orientación clínica* 9.ª ed. · Nielsen *Atlas de anatomía humana* · Guyton y Hall *Fisiología médica* 12.ª ed. (PDFs en `C:\OPENCODE\libros`, los índices están en `src/data/books.ts`). Las figuras del atlas se extrajeron de esos PDFs con `scripts/atlas-curate.py`.

## Cómo correr

```powershell
cd C:\OPENCODE\soma-med
npm install        # solo la primera vez
npm run dev        # http://localhost:5199 (vite.config.ts; --port si quieres otro)
```

Producción estática: `npm run build` → `dist/` (~34.6 MB con todas las imágenes; se puede servir con `npm run preview` o cualquier hosting estático).

**Publicación:** el repo `Mario-Cano30/soma-med` se despliega solo con GitHub Pages (`.github/workflows/pages.yml`, base `/soma-med/` vía la variable `BASE_PATH` en `vite.config.ts`; las rutas de imagen pasan por `src/lib/asset.ts`). En local, `npm run build` usa base `/` salvo que definas `BASE_PATH=/soma-med/`.

**PWA instalable:** `public/manifest.webmanifest` + `public/sw.js` (service worker registrado solo en producción desde `src/main.tsx`) + iconos en `public/icons/`. Se instala desde el navegador (Android/Chrome: prompt o menú ⋮ → «Instalar app»; iOS/Safari: Compartir → «Agregar a inicio») y cachea navegación e imágenes vistas para funcionar sin conexión.

## Scripts

| Script | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo Vite con HMR (puerto 5199) |
| `npm run build` | Typecheck (`tsc -b`) + build de producción a `dist/` |
| `npm run preview` | Sirve `dist/` localmente |
| `npm run typecheck` | `tsc -b` |
| `npm run lint` | `oxlint` |
| `npm run validate` | Valida integridad del contenido médico (sistemas, unidades, ids únicos, opciones, respuestas, atlas, imágenes existentes) |
| `npm run verify` | `typecheck` + `lint` + `validate` |

## Rutas (hash router)

| Hash | Vista |
|---|---|
| `#/inicio` | Panel: nivel, racha, meta diaria, práctica de hoy (simulacro, identificación, repaso), sistemas destacados, curso de histología, perla del día y atajos |
| `#/sistemas` | Mapa corporal interactivo (12 puntos) + 12 tarjetas con dominio |
| `#/sistema/<id>` | Detalle con pestañas **Guía · Conceptos · Fisiología · Clínica · Caso clínico · Unidades · Atlas · Practicar** (12 ids: `celular`, `musculoesqueletico`, `tegumentario`, `sangre-inmune`, `cardiovascular`, `respiratorio`, `digestivo`, `urinario`, `nervioso`, `endocrino`, `reproductor`, `sentidos`) |
| `#/unidades` | Curso de histología: **Unidades** (25) · **Ruta de estudio** (5 niveles) · **Conexiones** (8 cadenas) · **Mnemotecnia** · **Tablas** (8 comparativas) |
| `#/unidad/<n\|slug>` | Unidad: teoría en capas (Qué/Por qué/Cómo/Trampas/Regla clínica), fisiología, preguntas, tarjetas, atlas y preguntas abiertas |
| `#/atlas` | 370 láminas con filtros por sistema, tipo (micrografía/esquema/macroscopía) y origen, búsqueda y visor ampliado (lightbox) |
| `#/practicar` | Accesos a práctica: quiz por sistema/unidad, simulacro, identificación, repaso y mixto |
| `#/simulacro` | Simulacro configurable: alcance (todo SOMA o un sistema), nº de preguntas (15/25/40), tiempo límite de 1 min por pregunta; navegación anterior/siguiente y revisión final |
| `#/identificacion` | Ronda de identificación rápida con imagen (10 preguntas, 15 s por pregunta) |
| `#/quiz/<target>` | Quiz: `<sistema>` (hasta 20 al azar) · `u-<slug-unidad>` (todas las de la unidad) · `mixto` (10) · `examen` (20) |
| `#/repaso[/<scope>]` | Tarjetas SM-2: todo · `<sistema>` · `u-<slug-unidad>` (teclado: espacio = voltear, 1–4 = calificar) |
| `#/progreso` | Estadísticas, meta diaria, últimos 14 días, dominio por sistema, historial de simulacros, exportar/importar/reiniciar |
| `#/biblioteca` | Cómo usar SOMA, índices de los 4 libros, PDFs locales y aviso de estudio |

Tema claro **papel** (por defecto) y **noche** con el botón de la barra superior; tamaño de letra con A− / A+ (4 escalas). Las preferencias se aplican antes del primer pintado (`index.html`).

## Estructura

```
soma-med/
├─ index.html                    # aplica tema/escala antes de pintar
├─ vite.config.ts                # puerto 5199, chunkSizeWarningLimit
├─ public/
│  ├─ favicon.svg
│  ├─ media/ejemplo/             # 452 imágenes del curso de histología importado
│  └─ atlas/{ross,moore,guyton}/ # 303 figuras extraídas de los PDFs (27.5 MB)
├─ scripts/
│  ├─ validate-data.mjs          # validación de contenido (npm run validate)
│  └─ atlas-curate.py            # pipeline de extracción/curado del atlas (PyMuPDF)
├─ docs/evidencia/               # capturas de la verificación en navegador (v0.1 + v2-*)
└─ src/
   ├─ main.tsx · App.tsx         # arranque + router por hash
   ├─ index.css                  # Tailwind v4: tokens papel/noche, escala, componentes, animaciones
   ├─ types.ts                   # interfaces + SUBJECTS + ViewId
   ├─ data/
   │  ├─ index.ts                # SYSTEMS, SYSTEM_MAP, ALL_QUESTIONS, ATLAS, IMAGE_QUESTIONS, conteos…
   │  ├─ books.ts                # BOOKS con índice real extraído de los PDFs
   │  ├─ units.data.ts           # datos crudos de las 25 unidades, ruta, cadenas, mnemotecnias, tablas
   │  ├─ unidades.ts             # UNITS, UNIT_MAP, study path, cadenas, findUnit()
   │  ├─ atlas-extra.data.ts     # ATLAS_EXTRA_RAW (303 láminas de libros)
   │  └─ systems/
   │     ├─ <sistema>.ts         # 12 módulos base (contenido original)
   │     ├─ <sistema>.extra.ts   # 12 extras (guía, fisiología, conceptos, preguntas, tarjetas…)
   │     └─ merge.ts             # withExtra(): concatena los extras sobre la base
   ├─ lib/
   │  ├─ storage.ts · store.tsx · store-context.ts   # progreso (soma.v1)
   │  ├─ srs.ts · progress.ts · dates.ts · router.ts
   │  ├─ quiz.ts                 # buildQuiz(), prepareItem() (baraja opciones en cada sesión)
   │  ├─ explain.ts              # layersOf(q): capas de explicación de una pregunta
   │  ├─ prefs.ts                # tema y escala de letra (soma.theme, soma.scale)
   │  └─ format.ts               # formatSeconds, pct
   ├─ components/                # Layout, BodyMap, QuizRunner, Lightbox, CommandPalette (Ctrl+K), Ring, ProgressBar,
   │                             # SubjectBadge, SystemGlyph, diagrams/SystemDiagram (12 esquemas SVG)
   └─ views/                     # Home, Systems, SystemDetail, Unidades, Unidad, Atlas, Practicar, Simulacro,
                                 # Identificacion, Quiz, Review, ProgressView, Library
```

## Modelo de datos (resumen)

- `SystemModule`: `id, name, short, emoji, tagline, anatomia[], histologia[], fisiologia[]` (concepto: `term, essential, detail?, why?, how?, trap?, source`), `clinical[]`, `questions[]` (`id, subject, q, options[4], answer, explanation, source, level?, images?, simple?, why?, trap?, unitId?`), `flashcards[]`, y de los extras: `guide` (`what, why, how, traps, keyRule?, clinical?`), `physiology`, `mnemonics[]`.
- `UnitModule` (unidad de histología): `id, n, legacyId, title, short, systemId, emoji, knowledge` (igual que `SystemGuide`), `simple?, physiology?, questions[], flashcards[], atlas[], open[], corr?`. Las preguntas y tarjetas de unidades se suman al banco de su sistema (`SYSTEMS` en `src/data/index.ts`).
- `AtlasPlate`: `id, systemId, unitId?, title, image, kind (micrografia|macroscopia|esquema), stain?, identify?, fn?, caption?, source`.
- `Progress`: `xp`, `dailyGoal` (20 por defecto, 5–100), `dailyAnswers`, `lastStudyDay`, `streak`, `bestStreak`, `studyDays[]`, `answers` (`questionId → {correct, attempts, lastAt}`), `srs` (`flashcardId → {ease, interval, reps, lapses, due}`), `exams[]` (`date, score, total, seconds, wrongSystems[]`), `visitedSystems[]`, `updatedAt`.
- XP: acierto +10 · fallo +2 · simulacro/examen terminado +20 · tarjeta con grado ≥3 +4 (grado 1 +1). Nivel = `floor(xp/200)+1`.

## Cómo agregar contenido

1. **Sistema base**: edita `src/data/systems/<archivo>.ts` (mismo `id` que el archivo).
2. **Ampliación de un sistema**: agrega al array del `*.extra.ts` correspondiente (guía, fisiología, conceptos, perlas, preguntas, tarjetas). `withExtra` concatena los arrays; `guide` y `physiology` del extra reemplazan a los de la base.
3. Mantén 4 opciones por pregunta con `answer` 0–3, explicación y `source` (ej. "Guyton 12e, cap. 20"). Las opciones se barajan en tiempo de ejecución, así que la posición del índice en los datos no sesga el orden mostrado.
4. **Importante (validador):** los imports entre archivos de `src/data` llevan extensión `.ts` explícita (`from "./merge.ts"`, `from "./celular.extra.ts"`) para que `scripts/validate-data.mjs` (Node ESM con type-stripping) los resuelva.
5. **Unidades / atlas**: los datos crudos viven en `src/data/units.data.ts` y `src/data/atlas-extra.data.ts`. El atlas de libros se regenera con `python scripts/atlas-curate.py` (requiere PyMuPDF y los PDFs de `C:\OPENCODE\libros`; salida a `public/atlas/` + `atlas-extra.data.ts`).
6. **Imágenes**: si una pregunta o lámina apunta a `/media/...` o `/atlas/...`, el archivo debe existir en `public/` (el validador lo comprueba).
7. Corre `npm run verify` — `validate-data.mjs` debe terminar con 0 errores y 0 avisos.

## Verificación

- `npm run verify`: typecheck ✓, lint ✓ (0 avisos), validate ✓ (0 errores, 0 avisos).
- `npm run build`: ✓ (`dist/` 34.6 MB, JS 1.65 MB / 448 KB gzip, CSS 54.7 KB / 10.3 KB gzip).
- Navegador (Playwright, dev server `http://localhost:5199`): 16 rutas sin desbordamiento horizontal ni imágenes rotas, consola sin errores; flujos completos de quiz, simulacro cronometrado, identificación con temporizador, repaso con volteo, filtros y lightbox del atlas, tema noche, escala de letra, móvil 390×844 y rutas inválidas. Capturas en `docs/evidencia/v2-*.png`.

## Aviso

Material de repaso educativo basado en libros de texto; los resúmenes simplifican y pueden contener imprecisiones. Contrasta con la fuente original. No es criterio clínico.
