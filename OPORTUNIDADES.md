# OPORTUNIDADES — SOMA (soma-med)

> Backlog vivo de mejoras. Lo mantiene el agente con la skill `oportunidades-proyecto`.
> Estados: 💡 idea · 🔎 afinando · 🚧 en progreso · ✅ hecho · ❌ descartada · 🧊 en pausa
> Score = 2·I + (6−E) + (6−R) + F, máximo 25. F = encaje (5 extiende lo existente · 3 sigue patrones · 1 foránea).
> Costo: Gratis / Cuenta gratis / Pago.

_Actualizado: 2026-12-18 (v0.2)_

## En foco

| ID | Oportunidad | Lente | I | E | R | F | Score | Costo | Dónde se enchufa | Estado | Notas |
|----|-------------|-------|---|---|---|---|-------|-------|------------------|--------|-------|
| O-001 | Casos clínicos integradores | 0-8 | 5 | 2 | 1 | 5 | 24 | Gratis | `src/types.ts` (`SystemModule.cases`) · `src/views/SystemDetail.tsx` (nueva pestaña) · `src/data/systems/*.ts` | 💡 idea | Hoy solo hay perlas sueltas (`clinical[]`); un caso por sistema enlaza varios conceptos y prepara el examen clínico |
| O-002 | Búsqueda global (Ctrl+K) | 0-8 | 4 | 2 | 1 | 5 | 22 | Gratis | `src/components/Layout.tsx` (botón) · nuevo `src/components/CommandPalette.tsx` · reutiliza `ALL_QUESTIONS`, `ALL_FLASHCARDS`, `SYSTEMS` | 💡 idea | Con 108 conceptos + 72 tarjetas ya cuesta encontrar «¿dónde vi el surfactante?»; índice en memoria, sin deps |
| O-003 | PWA offline instalable | 0-8 | 4 | 2 | 2 | 4 | 20 | Gratis | `vite.config.ts` (manifest) · `index.html` · service worker mínimo · reutiliza todo `dist/` | 💡 idea | «Sin conexión» hoy depende de la pestaña abierta; instalarla en el celular/escritorio cierra el círculo local-first |
| O-004 | Diagramas SVG por sistema | 0-8 | 4 | 3 | 2 | 5 | 20 | Gratis | `src/components/` (nuevo `SystemDiagram.tsx`) · `src/views/SystemDetail.tsx` (hero) · `public/` o SVG inline | 💡 idea | `BodyMap.tsx` ya es SVG inline con hotspots: mismo patrón por sistema (corazón, nefrona, sinapsis…) sin assets externos |
| O-005 | Exportar tarjetas a Anki (TSV) | 0-8 | 3 | 1 | 1 | 4 | 20 | Gratis | `src/views/ProgressView.tsx` o `Review.tsx` (botón) · reutiliza `ALL_FLASHCARDS` y `FLASHCARD_SYSTEM` | 💡 idea | Muchos estudiantes ya viven en Anki; un `.txt` tabulado (frente↔reverso + sistema) se importa directo, sin backend |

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

## Descartadas (no re-proponer sin evidencia nueva)

| ID | Oportunidad | Motivo | Fecha |
|----|-------------|--------|-------|
| — | — | — | — |
