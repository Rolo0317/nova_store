# Nova Store — Uso de Inteligencia Artificial

> Documento de transparencia sobre el uso de herramientas IA · Prueba técnica Locatel · 2026

---

## Herramienta utilizada

**Claude Code (Anthropic)** — Asistente de IA integrado en el flujo de desarrollo vía CLI y extensión de VS Code. Modelo: `claude-sonnet-4-6`.

---

## Cómo se utilizó

### 1. Generación de código por fases

El proyecto se construyó en 10 fases (ver `PLANNING.md`). En cada fase se le indicó al asistente la fase a implementar, y este propuso la estructura de componentes, hooks y tests correspondientes, que fueron revisados y ajustados antes de integrar.

### 2. Resolución de errores de tests

Durante el desarrollo aparecieron varios conflictos en los tests que el asistente ayudó a diagnosticar:

- **Múltiples elementos con el mismo texto** (`getByText` → `getAllByText`) cuando el mismo texto aparecía en badge e inventario simultáneamente.
- **Mocks de Zustand con selectores** — la diferencia entre `useStore()` y `useStore(selector)` requirió actualizar los mocks para que soportaran ambas formas de llamada.
- **`window.matchMedia` no implementado en jsdom** — el asistente identificó la causa raíz (la cadena de importaciones desde `@/components/ui` llegaba transitivamente a `uiStore` que llama `matchMedia`) y propuso el mock global correcto en `setup.ts`.

### 3. Diagnóstico de bugs

- **Rango de precios incorrecto** — El `DEFAULT_PRICE_RANGE = [0, 2000]` era evidentemente erróneo para precios en COP. El asistente detectó la inconsistencia al leer el código y propuso cambiarlo a `[0, 4_000_000]`, actualizando también el sentinel en `useProducts.ts`.
- **Flash de tema claro** — El asistente identificó que `dark` class nunca se aplicaba antes de `createRoot` y propuso la IIFE síncrona en `main.tsx`.

### 4. Configuración del entorno de build

- Diagnóstico de errores de `tsc -b`: test files incluidos en `tsconfig.app.json`, `@types/node` faltante para `vite.config.ts` y `playwright.config.ts`, tipo `test` ausente en Vite sin la referencia triple-slash de Vitest.
- Propuso y ejecutó las correcciones en los tres archivos de configuración.

### 5. Escritura de documentación

Este archivo `ia.md`, el `README.md` y `decisiones.md` fueron generados con asistencia del modelo, basándose en el código real construido durante el desarrollo.

---

## Lo que NO hizo la IA

- **Definición de requisitos** — El plan de fases y el scope de cada una fue diseñado previamente.
- **Revisión de calidad final** — Cada archivo generado fue leído y validado antes de ser commiteado.
- **Elecciones de arquitectura** — Decisiones como Zustand vs Redux, server-side filtering, URL-synced filters o la cadena `memo + useCallback` fueron evaluadas críticamente antes de aceptarlas (ver `decisiones.md`).

---

## Observaciones sobre el flujo de trabajo con IA

1. **La IA acelera la escritura de boilerplate** — Componentes repetitivos (badges, skeleton loaders, aria-labels) se generan correctamente a la primera con instrucciones precisas.

2. **Los tests son una red de seguridad efectiva** — Cuando la IA cometió errores (mocks incompletos, assertions ambiguas), los tests fallaron y proveyeron el contexto necesario para corregir. El ciclo _gen → test → fix_ es más seguro que confiar en la IA a ciegas.

3. **El contexto acumulado importa** — El asistente mantenía memoria de decisiones previas (e.g., el rango de precios COP, el selector pattern de Zustand) lo que evitó repetir los mismos errores en fases posteriores.

4. **La revisión humana es indispensable** — Algunos mocks fueron demasiado permisivos (type assertions `as ReturnType<typeof useCart>` con objetos incompletos). Sin revisión, estos pasan los tests pero ocultan regresiones reales.
