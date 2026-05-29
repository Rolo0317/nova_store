# Nova Store — Decisiones Técnicas

> Documento de arquitectura y razonamiento · Prueba técnica Locatel · 2026
> Última actualización: 2026-05-29

---

## 1. Vite + React SPA en lugar de Next.js

**Decisión:** SPA pura con Vite 5.

**Razonamiento:** La prueba no requiere SEO ni SSR. Una SPA es más sencilla de dockerizar (solo Nginx / `vite preview`), elimina la complejidad del hidratado server-side y mantiene el foco en las habilidades de frontend puro. Vite ofrece HMR instantáneo y builds 10–20× más rápidos que webpack con configuración mínima.

**Trade-off aceptado:** Sin indexación automática por motores de búsqueda. Mitigado con meta tags OG y PWA manifest incluidos en `index.html`.

---

## 2. Zustand en lugar de Redux Toolkit

**Decisión:** 3 stores Zustand (`cartStore`, `filtersStore`, `uiStore`).

**Razonamiento:** Zustand tiene ~1 kB gzip y cero boilerplate de actions/reducers/selectors. Para el scope de la prueba (carrito, filtros, UI state) es suficiente y mantiene el código legible. La API de selectors (`useStore((s) => s.value)`) evita re-renders innecesarios sin memorización adicional.

**Trade-off aceptado:** Sin Redux DevTools nativo (Zustand tiene su propio middleware de DevTools pero no se configuró). Sin immer por defecto para mutaciones complejas.

---

## 3. Tailwind CSS en lugar de CSS Modules o Styled Components

**Decisión:** Utility-first con Tailwind 3, design tokens en `tailwind.config.ts`.

**Razonamiento:** Velocidad de desarrollo superior para interfaces responsive. Los tokens centralizados (`primary-500 = #6C63FF`, `accent-400 = #FF6584`, `rounded-card`, `shadow-card`) garantizan consistencia sin extraer archivos CSS separados. El purging de Tailwind produce solo 6 kB gzip de CSS en producción.

**Trade-off aceptado:** Clases largas en el JSX. Mitigado con el helper `cn()` para clases condicionales y extrayendo variantes complejas a constantes.

---

## 4. Filtrado server-side en Express mock

**Decisión:** La API Express filtra, pagina y ordena los 36 productos en el servidor.

**Razonamiento:** Simula un caso real donde el catálogo puede tener miles de productos y no es viable enviar todos al cliente. Permite implementar paginación real, búsqueda full-text (aunque simple) y ordenamiento correcto sin lógica client-side compleja.

**Trade-off aceptado:** Un request adicional por cada cambio de filtro. Mitigado con debounce de 300 ms en la búsqueda y cancelación de requests anteriores (`cancelled` flag en el `useEffect`).

---

## 5. Filtros sincronizados en URL (query params)

**Decisión:** Hook `useUrlFiltersSync` que hidrata el `filtersStore` desde la URL en el montaje y refleja cambios del store en la URL con `replace: true`.

**Razonamiento:** Los filtros en URL son shareables y sobreviven un refresh de página. No requiere back-end ni base de datos adicional. La lógica de sincronización está encapsulada en un solo hook reutilizable.

**Trade-off aceptado:** Complejidad extra en el hook para evitar loops (flag `initializedRef`). Los filtros se serializan como strings en la URL lo que requiere parseo cuidadoso.

---

## 6. `CartDrawer` y `Toast` como overlays globales en `App.tsx`

**Decisión:** Ambos componentes se montan fuera del árbol de rutas, directamente en `App.tsx`.

**Razonamiento:** El carrito debe ser accesible desde cualquier página (catálogo y detalle). Si estuviera dentro del `<Routes>` se desmonataría al navegar, perdiendo el estado de animación de cierre. Al estar fuera, persisten sin importar la ruta activa.

**Trade-off aceptado:** Un componente siempre en el DOM aunque no sea visible. Mitigado con CSS `translate-x-full` (fuera de viewport) en lugar de `display: none`, lo que preserva las transiciones.

---

## 7. `FilterDrawer` en `CatalogPage` en lugar de en `App.tsx`

**Decisión:** El cajón de filtros móvil se monta dentro de `CatalogPage`.

**Razonamiento:** Los filtros son específicos del catálogo. Montarlo globalmente implicaría renderizar FilterSidebar (con sus queries de categorías) en todas las páginas innecesariamente.

**Trade-off aceptado:** El drawer desaparece al navegar a detalle. Esto es correcto UX: el usuario en la página de detalle no necesita los filtros del catálogo.

---

## 8. `React.memo` + `useCallback` para `ProductCard`

**Decisión:** `memo(ProductCard)` + `useCallback` en `handleAddToCart` (CatalogPage) + `useCallback` en `addToCart` (useCart).

**Razonamiento:** El catálogo renderiza hasta 12 tarjetas por página. Sin `memo`, un cambio en el estado del carrito (totalItems) provoca re-renders de todas las tarjetas aunque sus props no hayan cambiado. La cadena `useCallback(addToCart) → useCallback(handleAddToCart) → memo(ProductCard)` garantiza estabilidad de referencia de la prop `onAddToCart`.

**Trade-off aceptado:** Complejidad adicional en el hook. `useCallback` en funciones con pocas dependencias tiene costo mínimo.

---

## 9. Precios en COP con rango hasta $4.000.000

**Decisión:** `DEFAULT_PRICE_RANGE = [0, 4_000_000]`. `formatPrice` usa `Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 })`.

**Razonamiento:** Los productos mock tienen precios realistas colombianos (desde $29.900 libros hasta $3.499.000 laptops). El rango inicial de `[0, 2000]` era un error evidente (precio máximo de $2.000 COP no alcanza para ningún producto). El formato `$3.499.000` es el estándar COP.

**Trade-off aceptado:** El slider de precio con `MAX=4_000_000` y `STEP=50_000` tiene 80 posiciones, lo que es manejable en UI.

---

## 10. Persistencia del carrito en `localStorage`

**Decisión:** `cartStore` usa `zustand/middleware/persist` bajo la clave `nova-store-cart`.

**Razonamiento:** El usuario espera que su carrito sobreviva un refresh de página o cierre/apertura del navegador. `localStorage` es suficiente para una SPA sin autenticación.

**Trade-off aceptado:** Sin sincronización entre pestañas (no usa `StorageEvent`). Sin TTL: el carrito nunca expira salvo limpieza manual del storage.

---

## 11. Inicialización de dark mode antes del primer render

**Decisión:** IIFE síncrona en `main.tsx` que aplica la clase `dark` en `<html>` antes de `createRoot`.

**Razonamiento:** Si la clase se aplicara dentro de un `useEffect` (después de hidratación), el usuario vería un flash del tema claro antes de que React montara. La IIFE corre síncronamente durante la carga del módulo, antes de cualquier pintura.

**Trade-off aceptado:** Duplicación mínima de la lógica de lectura del storage (también está en `uiStore`). Justificada porque el objetivo es distinto: aplicar clase CSS vs inicializar estado React.

---

## 12. Mock API con Node.js + Express en lugar de JSON Server

**Decisión:** Backend propio con Express y TypeScript.

**Razonamiento:** JSON Server no soporta lógica de negocio personalizada (filtrado multi-campo, paginación con metadatos `total`/`totalPages`, búsqueda en múltiples campos). El backend propio permite implementar exactamente los endpoints necesarios con los headers CORS correctos y la estructura de respuesta esperada por el frontend.

**Trade-off aceptado:** Más código que mantener. Justificado porque el backend es pequeño (~200 líneas) y demuestra conocimiento de Node.js + Express.

---

## 13. Vercel como plataforma de despliegue

**Decisión:** Despliegue del backend como función serverless en Vercel y del frontend como sitio estático Vite también en Vercel.

**Razonamiento:** Vercel ofrece integración nativa con GitHub (deploy automático en cada push), soporte para TypeScript sin configuración adicional via `@vercel/node`, y un CDN global. Para el frontend Vite, el output estático en `dist/` se sirve directamente. Para el backend Express, `@vercel/node` compila el TypeScript con esbuild y envuelve el app exportado como función serverless.

**Trade-off aceptado:** Las funciones serverless de Vercel tienen cold start de ~200-500 ms. Para una API de productos mock sin estado, esto es aceptable. Un servicio de larga ejecución (WebSockets, jobs) requeriría Railway o Render.

---

## 14. Dos proyectos separados en Vercel (no monorepo)

**Decisión:** Frontend y backend se despliegan como proyectos Vercel independientes apuntando al mismo repositorio GitHub con diferentes `Root Directory`.

**Razonamiento:** Vercel no soporta bien monorepos con múltiples servicios de diferente naturaleza (estático + serverless). Dos proyectos separados permiten variables de entorno independientes, dominios diferentes, y logs separados. El costo es idéntico en el plan gratuito.

**Trade-off aceptado:** Dos URLs que gestionar. El CORS del backend debe actualizarse cuando cambia el dominio del frontend.

---

## 15. Imágenes de productos con loremflickr por keyword

**Decisión:** Las imágenes de los 36 productos usan `https://loremflickr.com/{w}/{h}/{keyword}?lock={n}` en lugar de `picsum.photos` con seeds numéricos.

**Razonamiento:** `picsum.photos` asigna fotografías aleatorias de naturaleza/paisajes sin importar el seed. Esto generaba la desincronización visual reportada (una laptop mostraba una cascada). `loremflickr` devuelve fotos de Flickr filtrando por keyword, por lo que `laptop,computer` muestra laptops reales. El parámetro `lock` hace la URL determinista.

**Trade-off aceptado:** Depende de la disponibilidad de Flickr/loremflickr. Sin internet las imágenes no cargan (igual que cualquier CDN externo). Para producción real se usaría un CDN propio con imágenes de producto reales.

---

## Organización del proyecto

El proyecto sigue una arquitectura **feature-first dentro de domain-first**:

```
src/
├── api/        → Capa de acceso a datos (fetch + tipado de errores)
├── store/      → Estado global Zustand por dominio
├── hooks/      → Custom hooks: lógica reutilizable sin JSX
├── types/      → Interfaces TypeScript compartidas entre capas
├── utils/      → Funciones puras sin side-effects
├── components/
│   ├── ui/     → Design system: primitivos sin lógica de negocio
│   ├── layout/ → Estructura de página (Header, PageWrapper)
│   ├── product/→ Dominio producto
│   ├── filters/→ Dominio filtros
│   └── cart/   → Dominio carrito
└── pages/      → Páginas lazy-loaded (ensamblado de componentes)
```

**Por qué esta estructura:** Separa claramente las capas (datos, estado, UI) y agrupa por dominio. Un componente nuevo de producto sabe exactamente dónde va sin ambigüedad.

**Convenciones aplicadas:**
- Un componente por archivo en su propio directorio (`ProductCard/ProductCard.tsx`)
- Barrel export en `ui/index.ts` para importar desde un punto único
- Alias `@/` para evitar imports relativos largos
- Tipos en `/types/` separados por dominio (`product.ts`, `cart.ts`, `filters.ts`)

---

## Estrategias frontend

### Renderizado
SPA con code splitting por rutas via `React.lazy()`. El bundle inicial (~73 kB gzip) incluye solo React + Router + Zustand. Las páginas se cargan bajo demanda.

### Patrones de componentes
- **Composición sobre herencia**: los primitivos UI (`Button`, `Badge`, `Input`) se componen en componentes de dominio (`ProductCard`, `CartItem`)
- **Container/Presenter**: las páginas leen estado y pasan datos como props a componentes presentacionales
- **Render optimization**: `React.memo` + `useCallback` en la cadena `CatalogPage → ProductGrid → ProductCard`

### URL como fuente de verdad para filtros
Los filtros se serializan en la URL (query params) y se sincronizan bidireccionalmentevía `useUrlFiltersSync`. Shareables, persistentes en refresh y compatibles con el botón "Atrás".

---

## Performance

### Bundle
| Técnica | Implementación |
|---|---|
| Code splitting | `React.lazy()` en las 3 páginas |
| Tree shaking | Vite + rollup elimina código no usado |
| CSS purging | Tailwind → 34 kB / 6 kB gzip |

### Imágenes
- `loading="lazy"` en todas las imágenes del catálogo
- `width` y `height` explícitos para prevenir CLS
- `decoding="async"` en ProductGallery
- Fallback SVG cuando la imagen falla

### Re-renders
- `React.memo(ProductCard)` — no re-renderiza al cambiar el carrito
- `useCallback(addToCart)` — referencia estable
- `useMemo(fetchKey)` — `JSON.stringify` solo corre cuando cambia un filtro

### Requests
- Debounce 300 ms en búsqueda
- Cancelación de requests anteriores con flag `cancelled` en `useEffect`

---

## Accesibilidad

### Estándares aplicados: WCAG 2.1 nivel AA

| Área | Implementación |
|---|---|
| **Teclado** | Todos los interactivos: Tab/Enter/Escape |
| **Focus visible** | `focus-visible:ring-2 ring-primary-500` global |
| **ARIA** | `role="dialog"` + `aria-modal` en drawers; `aria-live="polite"` en cantidad carrito |
| **Semántica** | `<main>`, `<header>`, `<nav>`, `<aside>`, `<footer>`, `<article>` |
| **Imágenes** | `alt` descriptivo en productos; `aria-hidden` en decorativas |
| **Formularios** | Labels con `htmlFor`/`aria-describedby`; `aria-invalid` en errores |

### Decisiones específicas
- Drawers usan CSS `translate` (no `display:none`) para mantener el árbol de accesibilidad
- Skeleton loaders con `role="status"` para anunciar estado de carga a lectores de pantalla
- Badge del carrito con `aria-hidden="true"`; el conteo real vive en texto dentro del drawer

---

## Testing

### Estrategia
**Prioridad: integración > unitario > E2E** (justificado por tiempo limitado).

| Nivel | Herramienta | Qué cubre |
|---|---|---|
| Unitario | Vitest | Utilidades puras (formatPrice, cn, discountPercent) |
| Integración | Vitest + RTL | Comportamiento de componentes con interacción real |
| E2E | Playwright | Configurado, sin tests implementados |

### Filosofía
- Tests de comportamiento, no de implementación
- Mocks mínimos: solo fetch API, router, stores externos
- El `filtersStore` se usa real en tests de FilterSidebar

### Cobertura actual
```
Unitarios e integración — Vitest + RTL: 75/75 · 7 archivos
  Button (8) · RatingStars (5) · ProductCard (13)
  CatalogPage (6) · FilterSidebar (10)
  ProductDetailPage (17) · CartDrawer (15)

E2E — Playwright: 25/25 · 3 archivos · Chromium + Mobile Chrome
  catalog.spec.ts        (8)  carga inicial sin interacción, filtros, búsqueda,
                               URL sync, mobile drawer, empty state, navegación
  product-detail.spec.ts (9)  galería, breadcrumb, carrito, favoritos, vistos recientemente
  cart.spec.ts           (8)  agregar/eliminar/cantidad, persistencia localStorage,
                               envío gratis, Quick View modal, Escape key
```

---

## Qué haría con más tiempo

En orden de impacto:

**1. Barra de búsqueda global en el header**
Playwright está configurado pero sin tests escritos. Flujos críticos:
- Búsqueda → filtrado → agregar al carrito → verificar badge y subtotal
- Detalle de producto → seleccionar variante → añadir → abrir drawer
- Persistencia del carrito en localStorage entre recargas

**2. Infinite scroll en el catálogo**
Actualmente la búsqueda vive en el sidebar de filtros, invisible en mobile sin abrir el drawer. Una barra centrada en el header (estilo Amazon/MercadoLibre) es más descubrible y el punto de entrada principal para el usuario.

**3. Infinite scroll en el catálogo**
Reemplazar paginación por `IntersectionObserver`. Más moderno y fluido; está en los bonus solicitados.

**4. Imágenes reales de producto**
Las actuales son de loremflickr (fotos de Flickr por keyword). Con más tiempo usaría un CDN propio con fotos de fondo blanco, múltiples ángulos y consistencia visual —imprescindible en e-commerce real.

**5. Lighthouse y Core Web Vitals**
Correr Lighthouse en producción y optimizar hasta 90+ en las 4 métricas. El LCP mejoraría con `<link rel="preload">` para las primeras imágenes del catálogo.

**6. Storybook para el design system**
Documentar cada componente primitivo con sus variantes y estados. Facilita colaboración con diseñadores y hace el design system autónomo y mantenible.

**7. Internacionalización (i18n)**
`react-i18next` para soporte español/inglés. Toda la UI está en español hardcodeado.

**8. Optimistic UI en el carrito**
Mostrar el cambio inmediatamente sin esperar confirmación del servidor. En una app real con backend, la latencia haría notable la diferencia.

**9. Service worker y modo offline**
Cachear el catálogo con Workbox. El manifest PWA ya existe; solo falta el service worker.

**10. Autenticación y checkout real**
Login/registro, historial de pedidos, lista de deseos, integración con pasarela de pago (Stripe/PayU). El botón "Ir al checkout" es actualmente un placeholder.
