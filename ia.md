# Nova Store — Uso de Inteligencia Artificial

> Documento de transparencia sobre el uso de herramientas IA  
> Prueba técnica Locatel · 2026  
> Última actualización: 2026-05-29

---

## Herramienta utilizada

**Claude Code (Anthropic)** — Asistente de IA integrado en el flujo de desarrollo vía CLI y extensión de VS Code. Modelo: `claude-sonnet-4-6`.

**Skills instaladas (sistema de extensiones de Claude Code):**
- `mindrally/skills@nextjs-react-typescript` — buenas prácticas React + TypeScript
- `patricio0312rev/skills@framer-motion-animator` — guías de animaciones con Framer Motion

---

## Prompts relevantes

A continuación algunos de los prompts reales utilizados durante el desarrollo, que muestran cómo se dirigió la IA:

### Inicio del proyecto
```
"leee los md y sigue con la fase 3"
```
El asistente leyó PLANNING.md y PROGRESS.md, entendió el contexto acumulado y construyó el Header, ProductCard, ProductGrid y CatalogPage con tests.

### Diagnóstico de bug crítico
```
"Al cargar la página por primera vez ocurre lo siguiente:
- Las imágenes no aparecen
- Los detalles/información no aparecen
- Al hacer click en cualquier filtro de categoría, todo carga correctamente

El problema raíz probable: el fetch o render está condicionado a un cambio de estado
del filtro (onChange/onClick), pero no se ejecuta al montar el componente"
```
El asistente identificó que el `prevKeyRef` en `useProducts.ts` bloqueaba el segundo `useEffect` de React StrictMode y propuso eliminar el ref.

### Corrección de emojis
```
"REGLA: cero emojis en toda la respuesta y elimina todos los emojis de línea de código"
```
Reemplazó 🎉 en CartSummary, 🛒 en CartDrawer, 🔍/⚠️ en CatalogPage con SVG inline, y los emojis de categorías del backend con iconos Heroicons en CategoryFilter.

### Despliegue en Vercel
```
"el despliegue lo realizaremos en vercel lo ideal es que sea el backend y el frontend
entonces necesitamos que funcione"
```
El asistente creó `vercel.json` para ambos proyectos, adaptó el `server.ts` para exportar la app condicionalmente, y ajustó el CORS para aceptar dominios `.vercel.app`.

### Corrección del error de despliegue
```
"me aparece error not found en el production deployment de vercel"
```
El asistente diagnosticó que Vercel clonaba el commit anterior a la configuración, identificó el problema con `tsconfig.json` (`NodeNext` → `ESNext + Bundler`) y añadió `includeFiles: src/**` al vercel.json del backend.

### Actualización de documentación
```
"actualiza los md de front recuerda que debes ir haciendo commit a todo por favor"
```
El asistente actualizó README.md, PROGRESS.md, FRONTEND.md, decisiones.md e ia.md con commits individuales en español humanizado.

### Verificación de requisitos
```
"este proyecto que realizamos cumple con estos requisitos? [lista de requisitos]"
```
El asistente hizo un análisis honesto identificando 4 secciones faltantes en decisiones.md, 1 en ia.md, y la ausencia de 'Qué haría con más tiempo' — y las completó inmediatamente.

### Tests E2E con Playwright
```
"corrigelo por favor"
```
El asistente escribió 25 tests E2E distribuidos en 3 archivos (catalog, product-detail, cart), los ejecutó contra el servidor de desarrollo y verificó que pasaran los 25 en Chromium y Mobile Chrome antes de hacer el commit.

---

## Cómo se utilizó

### 1. Generación de código por fases

El proyecto se construyó en 10 fases (ver `PLANNING.md`). En cada fase se le indicó al asistente la fase a implementar, y este propuso la estructura de componentes, hooks y tests correspondientes, que fueron revisados antes de integrar.

### 2. Diagnóstico y resolución de bugs

**Bug crítico — carga inicial rota (React StrictMode):**
El catálogo no mostraba productos al entrar por primera vez; sólo cargaba tras hacer clic en un filtro. El asistente identificó la causa raíz: en React StrictMode el componente monta dos veces. El `prevKeyRef` bloqueaba el segundo `useEffect` porque encontraba el fetchKey idéntico y retornaba sin hacer fetch. Solución: eliminar el `prevKeyRef` y confiar en el array de dependencias del efecto.

**Bug CORS en producción:**
Al desplegar en Vercel, el frontend no podía comunicarse con el backend. El asistente actualizó el middleware CORS para aceptar automáticamente cualquier dominio `.vercel.app` sin necesidad de hardcodear URLs.

**Errores de tests (múltiples):**
- `getByText('Agotado')` múltiples elementos → `getAllByText`
- `getByRole('button', { name: /añadir/i })` múltiple → selector exacto
- `window.matchMedia is not a function` en jsdom → mock en setup.ts
- `getByText(/envío gratis/)` no encontrado → emoji en el texto → reemplazado con SVG

### 3. Configuración del entorno de build

- Diagnóstico de errores de `tsc -b`: test files incluidos en tsconfig.app.json
- `@types/node` faltante para vite.config.ts y playwright.config.ts
- `/// <reference types="vitest" />` para tipar la propiedad `test` en Vite config
- Adaptación del tsconfig del backend (`NodeNext` → `ESNext + Bundler`) para compatibilidad con Vercel esbuild

### 4. Configuración de despliegue en Vercel

- Estructura del `vercel.json` del backend con `@vercel/node` e `includeFiles`
- Exportación condicional del servidor Express (solo arranca con `listen()` si no está en Vercel)
- `vercel.json` del frontend con rewrite para que React Router funcione en URLs directas
- Variables de entorno `.env.production`

### 5. Decisiones de diseño visual

- Cambio de fuente de Inter a Space Grotesk + DM Mono para mayor carácter tipográfico
- Animación stagger en ProductCard (55 ms por tarjeta) con `animation-delay` inline
- Logo shield SVG en el header que imita el diseño de la imagen de marca proporcionada
- Iconos SVG en el filtro de categorías para reemplazar emojis del backend
- Badge "Envío gratis" inspirado en MercadoLibre para productos >$500.000 COP

### 6. Actualización de imágenes de productos

El asistente identificó que `picsum.photos` con seeds numéricos retornaba paisajes/naturaleza sin relación con los productos ("Cartera Slim Bifold" mostraba una cascada). Propuso cambiar a `loremflickr.com` con keywords específicos por producto y parámetro `lock` para URLs deterministas, solucionando la desincronización imagen-nombre reportada.

### 7. Escritura de documentación

Los archivos `README.md`, `FRONTEND.md`, `PROGRESS.md`, `decisiones.md` e `ia.md` fueron generados con asistencia del modelo, basándose en el código real del proyecto.

---

## Lo que NO hizo la IA

- **Definición de requisitos y scope** — El plan de fases, las funcionalidades obligatorias y las decisiones de negocio fueron definidos previamente.
- **Revisión de calidad** — Cada archivo generado fue leído y validado antes de ser commiteado. Los tests que fallaban sirvieron como red de seguridad.
- **Elecciones de arquitectura sin contexto** — Decisiones como Zustand vs Redux, server-side filtering, o la estrategia de URL sync fueron evaluadas críticamente (ver `decisiones.md`).
- **Push automático a producción** — Todos los deploys a Vercel fueron iniciados manualmente por el desarrollador.

---

## Reflexiones sobre el flujo de trabajo con IA

1. **El ciclo gen → test → fix es más seguro que confiar a ciegas.** Cuando el asistente cometía errores (mocks incompletos, assertions ambiguas, acentos/ñ eliminados accidentalmente), los tests fallaban inmediatamente y proveían el contexto necesario para corregir.

2. **El contexto acumulado importa.** El asistente recordaba decisiones previas (rango de precios COP, selector pattern de Zustand, convención de commits en español humanizados) lo que evitó repetir los mismos errores en fases posteriores.

3. **La revisión humana es indispensable.** En un caso, al eliminar emojis del código el asistente eliminó también caracteres con acento (ñ, á, é) que no eran emojis. Sin revisión, los tests habría pasado pero el texto en UI habría quedado incorrecto.

4. **La IA acelera el boilerplate pero no reemplaza el criterio.** Componentes repetitivos, configuraciones, y documentación se generan rápido. Pero la decisión de "¿debería quedar aquí o allá?" requiere entendimiento del contexto que sólo el desarrollador tiene.

5. **Los commits humanizados en español mejorar la trazabilidad.** El asistente generó mensajes de commit conversacionales en español ("Corrijo el bug de carga inicial", "Preparo el backend para Vercel") que describen el porqué más que el qué, facilitando la revisión del historial por parte de evaluadores.
