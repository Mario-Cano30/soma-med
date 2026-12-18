# OPORTUNIDADES — SOMA (soma-med)

> Backlog vivo de mejoras. Lo mantiene el agente con la skill `oportunidades-proyecto`.
> Estados: 💡 idea · 🔎 afinando · 🚧 en progreso · ✅ hecho · ❌ descartada · 🧊 en pausa
> Score = 2·I + (6−E) + (6−R) + F, máximo 25. F = encaje (5 extiende lo existente · 3 sigue patrones · 1 foránea).
> Costo: Gratis / Cuenta gratis / Pago.

_Actualizado: 2026-12-18 (v0.4.1)_

## En foco

| ID | Oportunidad | Lente | I | E | R | F | Score | Costo | Dónde se enchufa | Estado | Notas |
|----|-------------|-------|---|---|---|---|-------|-------|------------------|--------|-------|
| — | — | — | — | — | — | — | — | — | — | — | — |

## Mini-specs acordados

_Ninguna pendiente: la v0.2 ejecutó el paquete de contenido y secciones pedido por el usuario (ver «Hechas»). Pedir «grill» de O-001 (la de mayor score) para seguir._

## Hechas

| ID | Oportunidad | Fecha | Verificación | Archivos |
|----|-------------|-------|--------------|----------|
| O-006 | Simulacro configurable (alcance todo/sistema, 15/25/40 preguntas, 60 s por pregunta) | 2026-12-18 | Navegador: configuración, cronómetro 15:00, anterior/siguiente conserva respuesta, resultados e historial; capturas `v2-08`, `v2-17`, `v2-18` | `src/views/Simulacro.tsx`, `src/components/QuizRunner.tsx` |
| O-007 | Curso de histología importado: 25 unidades (328 preguntas, 150 tarjetas, 67 láminas) + Ruta de estudio, Conexiones, Mnemotecnia y Tablas | 2026-12-18 | `npm run validate` 0/0; navegador: `#/unidades` 5 pestañas, `#/unidad/1` y `#/unidad/25`, `#/quiz/u-9`; capturas `v2-04`, `v2-05`, `v2-29` | `src/data/units.data.ts`, `src/data/unidades.ts`, `src/views/Unidades.tsx`, `src/views/Unidad.tsx`, `public/media/ejemplo/` |
| O-008 | Atlas curado: 370 láminas (67 del curso + 303 figuras de Ross, Moore y Guyton) con filtros, búsqueda y lightbox | 2026-12-18 | Navegador: 370 imágenes cargadas (0 rotas), filtros por sistema/tipo/origen, lightbox y Esc; capturas `v2-06`, `v2-15`, `v2-16`, `v2-22` | `scripts/atlas-curate.py`, `src/data/atlas-extra.data.ts`, `public/atlas/`, `src/views/Atlas.tsx`, `src/components/Lightbox.tsx` |
| O-009 | Identificación rápida con imagen (10 preguntas, 15 s por pregunta) | 2026-12-18 | Navegador: cuenta regresiva 15→13 s, auto-avance al agotarse, feedback; captura `v2-19` | `src/views/Identificacion.tsx`, `src/lib/quiz.ts`, `src/data/index.ts` (`IMAGE_QUESTIONS`) |
| O-010 | Tema papel / noche + escala de letra A−/A+ (4 niveles) | 2026-12-18 | Navegador: `data-theme=dark`, `data-scale=1` (17.5 px), persisten en `soma.theme`/`soma.scale`; capturas `v2-20`…`v2-22` | `src/lib/prefs.ts`, `src/index.css`, `index.html`, `src/components/Layout.tsx` |
| O-011 | Teoría nivel ejemplo: 12 guías por sistema, 12 fisiologías integradoras, conceptos con por qué/cómo/trampa, explicaciones en capas (En simple · Por qué · Trampa) | 2026-12-18 | `npm run validate` 0/0 (173 conceptos, 520 preguntas); pestañas Guía/Fisiología renderizadas; capturas `v2-03`, `v2-28`, `v2-12` | `src/data/systems/*.extra.ts`, `src/data/systems/merge.ts`, `src/lib/explain.ts`, `src/components/QuizRunner.tsx` |
| O-012 | Rediseño v0.2: sistema visual papel/noche, animaciones y pulido responsive (móvil 390 px sin scroll horizontal) | 2026-12-18 | Barrido de 16 rutas sin overflow ni errores de consola; 13 rutas a 390 px OK; capturas `v2-01`…`v2-29` | `src/index.css`, `src/views/*`, `docs/evidencia/` |
| O-001 | Casos clínicos integradores: 12 casos (uno por sistema) con viñeta, signos vitales, hallazgos y 3 pasos de razonamiento con feedback | 2026-12-18 | Navegador: pestaña «Caso clínico» en los 12 sistemas, flujo completo de 3 pasos con desenlace y perla; captura `v3-03` | `src/data/cases.ts`, `src/types.ts` (`ClinicalCase`), `src/views/ClinicalCaseView.tsx`, `src/views/SystemDetail.tsx` |
| O-002 | Búsqueda global Ctrl+K entre sistemas, unidades, casos, preguntas, tarjetas y láminas (índice en memoria, sin acentos) | 2026-12-18 | Navegador: «surfactante» → 11 resultados, Enter navega al quiz; captura `v3-01` | `src/components/CommandPalette.tsx`, `src/components/Layout.tsx` |
| O-003 | PWA instalable + publicación: manifest, iconos, service worker offline, repo público y GitHub Pages automático | 2026-12-18 | URL viva 200 (`/`, manifest, `sw.js`, iconos e imágenes OK); app renderiza en producción sin errores; captura `v3-06`. Nota: el Chromium de verificación bloquea los SW, así que la activación offline se probó por partes (script, caché y manifiesto correctos) | `public/manifest.webmanifest`, `public/sw.js`, `public/icons/`, `.github/workflows/pages.yml`, `vite.config.ts` (`BASE_PATH`), `src/lib/asset.ts`, `src/main.tsx` |
| O-004 | Diagramas SVG por sistema (12 esquemas etiquetados, inline, con acento del sistema) | 2026-12-18 | Navegador: hero SVG en la pestaña Guía de cada sistema; capturas `v3-04`, `v3-05` | `src/components/diagrams/SystemDiagram.tsx`, `src/views/SystemDetail.tsx` |
| O-005 | Exportar tarjetas a Anki (.txt TSV con etiquetas) | 2026-12-18 | Navegador: botón en Progreso genera el archivo (294 tarjetas) con mensaje de confirmación | `src/views/ProgressView.tsx` |
| O-013 | Explicaciones completas en las 520 preguntas (11 bloques estilo referencia: mecanismo, por qué no las otras, clave visual, correlación clínica…) unificadas en quiz y resultados | 2026-12-18 | `npm run verify` 0/0; navegador: 11 bloques + chips «Conecta con» en quiz y resultados (`v4-01`, `v4-02`, `v4-03`); bug de `u-<número>` corregido | `src/data/enhance/*.ts` (12), `src/data/question-enhance.ts`, `src/lib/explain.ts`, `src/components/QuizRunner.tsx` |
| O-014 | Más preguntas por tema: 24 nuevas (2 por sistema) con explicación completa desde el inicio | 2026-12-18 | `npm run verify` 0/0 (`questionsExtra: 24`); navegador: contadores por sistema subieron (1/20 en cardiovascular sigue, banco mayor) | `src/data/questions-extra.ts`, `src/data/index.ts`, `scripts/validate-data.mjs` |
| O-015 | Más casos por sistema: 24 casos (2 por sistema) con selector Caso 1/Caso 2 | 2026-12-18 | Navegador: chips Caso 1/Caso 2 en la pestaña Caso clínico, cambio de viñeta verificado | `src/data/cases-extra.ts`, `src/data/cases.ts`, `src/views/ClinicalCaseView.tsx` |
| O-016 | Diagramas por unidad de histología: 25 esquemas SVG temáticos | 2026-12-18 | Navegador: esquema visible en unidad 1 (membrana) y 25 (vesícula), etiquetas nítidas; capturas `v4-04`, `v4-05` | `src/components/diagrams/UnitDiagram.tsx`, `src/views/Unidad.tsx` |

## Descartadas (no re-proponer sin evidencia nueva)

| ID | Oportunidad | Motivo | Fecha |
|----|-------------|--------|-------|
| — | — | — | — |
