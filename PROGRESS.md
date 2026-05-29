# Nova Store — Estado del Proyecto

> Documento vivo para el equipo de desarrollo  
> Última actualización: 2026-05-29 · **Todas las fases completadas**

---

## Estado Rápido

| Fase | Nombre | Estado | Commit |
|------|--------|--------|--------|
| 0 | Setup e infraestructura | ✅ Completa | `a1a0997` |
| 1 | Datos mock y API | ✅ Completa | `0320090` |
| 2 | Design system base | ✅ Completa | `a20c3ce` |
| 3 | Catálogo de productos | ✅ Completa | `5834971` |
| 4 | Sistema de filtros | ✅ Completa | `7ed64fc` |
| 5 | Vista detalle del producto | ✅ Completa | `89eda2d` |
| 6 | Carrito de compras | ✅ Completa | `447621e` |
| 7 | Responsive + Accesibilidad | ✅ Completa | `39af947` |
| 8 | Performance | ✅ Completa | `299905b` |
| 9 | Bonus (dark mode + PWA) | ✅ Completa | `2761d77` |
| 10 | Documentación final | ✅ Completa | — |

**Tests:** 75/75 pasando · **Build:** limpio en ~1.5 s · **Bundle inicial:** ~73 kB gzip

---

## Cómo Levantar el Proyecto

### Opción A — Docker (recomendado, un solo comando)

```bash
docker-compose up
```

- Frontend disponible en: http://localhost:5173
- Backend disponible en: http://localhost:3001

### Opción B — Local sin Docker

```bash
# Terminal 1 — Backend
cd backend && npm install && npm run dev

# Terminal 2 — Frontend
cd frontend && npm install && npm run dev
```

### Comandos útiles

```bash
# Desde /frontend
npm test               # Vitest en modo watch
npm test -- --run      # Una sola pasada (CI)
npm run build          # tsc + vite build
npm run type-check     # Solo verificación de tipos
npm run test:e2e       # Playwright (requiere app corriendo)
```

---

## Resumen por Fase

### Fase 0 — Setup e infraestructura · `a1a0997`

- Vite 5 + React 18 + TypeScript strict mode
- Tailwind CSS con design tokens (primario `#6C63FF`, acento `#FF6584`)
- Zustand stores: `cartStore`, `filtersStore`, `uiStore`
- React Router v6 con lazy loading
- Vitest + React Testing Library + Playwright
- Docker Compose con healthcheck

### Fase 1 — Datos mock y API · `0320090`

- 36 productos en 6 categorías con precios realistas en COP
- Express backend con filtrado, búsqueda, paginación y sorting server-side
- Hooks del frontend: `useProducts`, `useProduct`, `useCategories`, `useCart`, `useFilters`, `useDebounce`
- Todos los endpoints verificados

### Fase 2 — Design system base · `a20c3ce` · 13/13 tests

- `Button` (5 variantes, 3 tamaños, loading, iconos)
- `ProductBadge` + `InventoryBadge`
- `Input` con label, error, hint, iconos
- `Select` nativo estilizado
- `Skeleton` + `SkeletonProductCard` + `SkeletonProductDetail`
- `RatingStars` (media estrella, aria accesible)
- `EmptyState`

### Fase 3 — Catálogo de productos · `5834971` · 27/27 tests

- `Header` sticky con dark mode toggle y `CartIcon` con badge animado
- `ProductCard` (`React.memo`): imagen lazy, badge, rating, precio, inventario, CTA
- `ProductGrid` responsive (1/2/3/4 cols)
- `CatalogPage` conectada a `useProducts` con skeletons, empty state y paginación

### Fase 4 — Sistema de filtros · `7ed64fc` · 37/37 tests

- `SearchBar` con debounce 300 ms y botón limpiar
- `CategoryFilter` multi-select con checkboxes
- `PriceRangeFilter` dual-slider (0–$4.000.000 COP, step $50.000)
- `SortSelect` con 5 opciones
- `InventoryFilter` con pills (`aria-pressed`)
- `FilterSidebar` con badge de filtros activos y botón "Limpiar"
- `useUrlFiltersSync`: filtros ↔ URL query params (shareable links)

### Fase 5 — Vista detalle del producto · `89eda2d` · 54/54 tests

- `ProductGallery` con thumbnails (`role="tablist"`) y `animate-fade-in` al cambiar imagen
- `VariantSelector` para color (swatch), talla y almacenamiento; opciones agotadas con slash diagonal
- `ProductDetailPage`: breadcrumb, galería, variantes, CTA con feedback, descripción `<details>`, tags, productos relacionados

### Fase 6 — Carrito de compras · `447621e` · 75/75 tests

- `QuantityControl` +/− con límite de stock y `aria-live="polite"`
- `CartItem` con imagen, variantes, precio de línea, eliminar
- `CartSummary` con barra de progreso hacia envío gratis ($500.000 COP)
- `CartDrawer` slide-in, backdrop, Escape key, body scroll lock, `role="dialog"`
- `Toast` fade-in global, auto-expira 2.5 s
- `uiStore`: `showToast` + timer de limpieza
- `useCart`: `addToCart` llama `showToast` tras añadir

### Fase 7 — Responsive + Accesibilidad · `39af947` · 75/75 tests

- `FilterDrawer`: cajón móvil desliza desde la izquierda, backdrop, scroll lock, Escape key
- `FilterSidebar`: prop `onClose` opcional → botón X para modo drawer
- `CatalogPage`: botón "Filtros" con badge de activos (solo mobile); `<aside>` semántico
- `Header`: panel de nav móvil expandible bajo el header row; `aria-controls` en hamburger; `focus-visible:ring` global

### Fase 8 — Performance · `299905b` · 75/75 tests

- `ProductGallery`: `width`/`height` + `decoding="async"` en imagen principal; `loading="lazy"` + `width`/`height` + `decoding="async"` en thumbnails
- `useProducts`: `useMemo` para `fetchKey` + `useCallback` para `refetch`
- `useCart`: `useCallback` para `addToCart` (referencia estable)
- `CatalogPage`: `useCallback` para `handleAddToCart`, `useMemo` para `activeFilterCount` y array de páginas
- Build fix: excluir test files de `tsconfig.app.json`; `@types/node` + `/// <reference types="vitest" />`

### Fase 9 — Bonus · `2761d77` · 75/75 tests

- `main.tsx`: IIFE síncrona aplica clase `dark` antes de `createRoot` → sin flash de tema
- `manifest.webmanifest`: nombre, short_name, `display: standalone`, `theme_color`, icono SVG, lang, categories
- `index.html`: `<link rel="manifest">` · `theme-color` dual (light/dark) · Apple PWA meta · Open Graph

### Fase 10 — Documentación · este commit

- `README.md`: setup, funcionalidades, stack, API, estructura, tests, bundle
- `decisiones.md`: 12 decisiones técnicas con razonamiento y trade-offs
- `ia.md`: transparencia sobre uso de Claude Code en el desarrollo
- `PROGRESS.md`: actualizado con todas las fases completas

---

## Checklist de Entrega

- [x] Funcionalidades obligatorias completas (catálogo, filtros, detalle, carrito, responsive)
- [x] Git history con commits frecuentes y descriptivos (11 commits, una fase por commit)
- [x] Docker Compose funcional (`docker-compose up`)
- [x] README.md, decisiones.md, ia.md presentes
- [x] 75/75 tests pasando (`npm test -- --run`)
- [x] Build sin errores (`npm run build`)
- [x] Sin `console.log` en producción (backend solo tiene el log de inicio del servidor)
- [x] Sin `any` en TypeScript (strict mode activado)
- [x] Dark mode funcionando sin flash
- [x] PWA manifest con meta tags completos
