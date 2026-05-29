# Nova Store — Documentación técnica del Frontend

> Estado actual: 2026-05-29 · Desplegado en Vercel

---

## Stack y versiones

| Tecnología | Versión | Rol |
|---|---|---|
| React | 18.3 | UI library |
| TypeScript | 5.4 (strict) | Tipado estático |
| Vite | 5.2 | Build tool / dev server |
| Tailwind CSS | 3.4 | Estilos utility-first |
| Zustand | 4.5 | Estado global |
| React Router | 6.23 | Routing + lazy loading |
| Vitest | 1.6 | Tests unitarios / integración |
| React Testing Library | 16 | Tests de componentes |
| Playwright | 1.44 | Tests E2E |

---

## Tipografía

| Familia | Uso | Pesos |
|---|---|---|
| **Space Grotesk** | Cuerpo, UI, headings | 400 · 500 · 600 · 700 |
| **DM Mono** | Precios, valores numéricos | 400 · 500 |

Ambas fuentes se cargan desde Google Fonts con `display=swap`.

---

## Paleta de colores

### Primary — Violeta

| Token | Hex |
|---|---|
| `primary-50` | `#f0effe` |
| `primary-500` | **`#6C63FF`** (base) |
| `primary-600` | `#5a4ee8` (hover CTA) |
| `primary-700` | `#4b3dd0` |
| `primary-950` | `#201b52` |

### Accent — Coral

| Token | Hex |
|---|---|
| `accent-400` | **`#ff6584`** (badges descuento) |
| `accent-500` | `#f83b60` |

### Fondos y texto

| Contexto | Claro | Oscuro |
|---|---|---|
| Fondo página | `slate-50` | `slate-950` |
| Texto principal | `slate-900` | `slate-50` |
| Texto secundario | `slate-600` | `slate-400` |
| Fondo card | `white` | `slate-900` |
| Borde card | `slate-100` | `slate-800` |
| Header | `white/80 blur` | `slate-900/80 blur` |

### Colores semánticos

| Color | Uso |
|---|---|
| `emerald-*` | Stock disponible, envío gratis |
| `amber-*` | Stock bajo, badge "Hot" |
| `red-*` | Agotado, botón danger |
| `violet-600` | Badge "Limitado" |
| `amber-500` | Badge "Hot" |

---

## Espaciado y bordes

```
Base:           4px (escala Tailwind estándar)
rounded-card:   0.75rem (12px) — tarjetas, skeletons
rounded-modal:  1.00rem (16px) — definido
rounded-2xl:    1.00rem — ProductCard, drawers
rounded-lg:     0.50rem — botones, inputs
rounded-full:   9999px — pills, badges
```

---

## Sombras

```
shadow-card:       0 2px 8px rgba(0,0,0,0.08)
shadow-card-hover: 0 8px 24px rgba(108,99,255,0.15)
ProductCard hover: 0 12px 32px rgba(108,99,255,0.12/0.22 dark)
```

---

## Animaciones

| Nombre | Duración | Curva | Descripción |
|---|---|---|---|
| `fade-in` | 0.45 s | `cubic-bezier(0.16,1,0.3,1) both` | Aparición con slide-up 12px |
| `slide-in-right` | 0.3 s | `ease-out` | CartDrawer entrance |
| `shimmer` | 1.6 s | `linear infinite` | Skeleton placeholders |

**Stagger en ProductGrid:** cada `ProductCard` recibe `staggerIndex × 55 ms` de delay (máx. 11 tarjetas × 55 ms = 605 ms).

---

## Logo

El logo del header es un SVG inline de 36×36px que dibuja:
- Escudo con relleno en tech-blue (`#0d47a1` → `#1565C0`)
- Letras "N" en blanco
- Flecha de crecimiento en `#90CAF9`
- Líneas de circuito con nodos en `#42A5F5`

La misma geometría está en `public/favicon.svg` a 32×32px.

Texto del header: **Nova** (azul `#1565C0`) + **Store** (slate-700) + subtítulo "Prueba Técnica · Locatel".

---

## Estructura de archivos

```
frontend/src/
├── main.tsx              IIFE dark mode + createRoot
├── App.tsx               BrowserRouter + lazy routes + overlays globales
├── index.css             Tailwind base + .skeleton + .thin-scrollbar
│
├── api/
│   ├── client.ts         fetch wrapper con ApiError
│   ├── products.ts       getAll · getBySlug · getRelated
│   └── categories.ts     getAll
│
├── store/
│   ├── cartStore.ts      Carrito · persist localStorage
│   ├── filtersStore.ts   Filtros · URL sync
│   └── uiStore.ts        isDarkMode · menus · toast
│
├── hooks/
│   ├── useProducts.ts    fetch con fetchKey useMemo + cancelled flag
│   ├── useProduct.ts     detalle + relacionados en paralelo
│   ├── useCategories.ts  lista de categorías
│   ├── useCart.ts        wrapper con useCallback + showToast
│   ├── useFilters.ts     re-export filtersStore
│   ├── useDebounce.ts    genérico 300 ms
│   └── useUrlFiltersSync.ts  URL ↔ filtersStore bidireccional
│
├── types/
│   ├── product.ts        Product · Category · Variants · Badges
│   ├── cart.ts           CartItem · CartState
│   └── filters.ts        FiltersState · FiltersActions · SortOption
│
├── utils/
│   ├── cn.ts             className merger
│   └── currency.ts       formatPrice (COP) · discountPercent
│
├── components/
│   ├── ui/               Design system primitivos
│   │   ├── Button/       5 variantes · 3 tamaños · loading · icons
│   │   ├── Badge/        ProductBadge · InventoryBadge
│   │   ├── Input/        label · error · hint · icons
│   │   ├── Select/       nativo estilizado
│   │   ├── Skeleton/     base · ProductCard · ProductDetail
│   │   ├── RatingStars/  media estrella · aria
│   │   ├── EmptyState/   icon · title · description · action
│   │   └── Toast/        global · aria-live · auto-expira
│   │
│   ├── layout/
│   │   ├── Header/       logo shield SVG · dark toggle · CartIcon · hamburger
│   │   └── PageWrapper/  spinner Suspense fallback
│   │
│   ├── product/
│   │   ├── ProductCard/  memo · stagger · envío gratis badge · hover violet
│   │   ├── ProductGrid/  grid 1→4 cols · skeletons
│   │   ├── ProductGallery/ tablist thumbnails · fade-in al cambiar
│   │   └── VariantSelector/ color · talla · almacenamiento · agotados
│   │
│   ├── filters/
│   │   ├── FilterSidebar/  conteo activos · limpiar · prop onClose
│   │   ├── FilterDrawer/   cajón móvil · backdrop · scroll lock · Escape
│   │   ├── SearchBar/      debounce 300 ms · botón X
│   │   ├── CategoryFilter/ SVG icons por slug (sin emojis)
│   │   ├── PriceRangeFilter/ dual range slider 0–$4M COP
│   │   ├── SortSelect/     5 opciones de ordenamiento
│   │   └── InventoryFilter/ pills aria-pressed
│   │
│   └── cart/
│       ├── CartDrawer/   slide-in right · backdrop · Escape · scroll lock
│       ├── CartItem/     imagen · variantes pills · QuantityControl · eliminar
│       ├── CartSummary/  progreso envío gratis · totales · CTA checkout
│       └── QuantityControl/ +/- · aria-live · límite de stock
│
└── pages/
    ├── CatalogPage/      aside filtros · mobile filter button · paginación
    ├── ProductDetailPage/ breadcrumb · galería · variantes · relacionados
    └── NotFoundPage/     404 simple
```

---

## Rutas

```
/                    → CatalogPage (lazy)
/products/:slug      → ProductDetailPage (lazy)
*                    → NotFoundPage (lazy)

Overlays globales (fuera de Routes):
  <CartDrawer />     — persiste entre páginas
  <Toast />          — notificación global
```

---

## Stores Zustand

### cartStore — `localStorage: nova-store-cart`

```ts
items, isOpen
addItem(product, variants?) · removeItem(id) · updateQuantity(id, qty)
clearCart · openCart · closeCart · toggleCart
totalItems() · subtotal()
```

### filtersStore — URL-synced

```ts
search · categories · priceRange[0–4_000_000] · inventoryStatus · sortBy · page
setSearch · setCategories · toggleCategory · setPriceRange
setInventoryStatus · setSortBy · setPage · resetFilters
```

### uiStore

```ts
isDarkMode (persist: nova-store-dark-mode)
isMobileMenuOpen · isFilterSidebarOpen · toastMessage
toggleDarkMode · toggleMobileMenu · toggleFilterSidebar
showToast(msg, ms=2500) · hideToast
```

---

## Optimizaciones de rendimiento

| Técnica | Implementación |
|---|---|
| Code splitting | `React.lazy()` en las 3 páginas |
| Lazy images | `loading="lazy"` en thumbnails y ProductCard |
| Dimensiones explícitas | `width`/`height` en todas las `<img>` |
| Decodificación async | `decoding="async"` en ProductGallery |
| Memoización componentes | `React.memo(ProductCard)` |
| Referencias estables | `useCallback` en `addToCart` y `handleAddToCart` |
| Memoización cálculos | `useMemo` para `fetchKey`, `activeFilterCount`, `pageNumbers` |
| Debounce búsqueda | 300 ms en SearchBar / useProducts |
| Cancelación requests | flag `cancelled` por efecto |
| Tailwind purge | ~34 kB CSS → 6 kB gzip |

---

## Bug crítico resuelto

**Síntoma:** Al cargar la página por primera vez, las imágenes y los productos no aparecían. Al hacer clic en cualquier filtro de categoría, todo cargaba correctamente.

**Causa raíz:** React StrictMode monta los componentes dos veces en desarrollo. El `useEffect` de `useProducts` usaba un `prevKeyRef` para evitar fetches duplicados. La primera ejecución guardaba el `fetchKey` en el ref; la segunda lo encontraba idéntico y retornaba sin hacer fetch. El `fetchKey` nunca cambiaba hasta que el usuario tocaba un filtro.

**Solución:** Se eliminó el `prevKeyRef`. El array de dependencias de `useEffect` ya previene ejecuciones innecesarias. El flag `cancelled` maneja las requests concurrentes correctamente.

---

## Tests

```
75/75 pasando en 7 archivos:

Button.test.tsx              8   variantes, tamaños, loading, disabled
RatingStars.test.tsx         5   media estrella, aria-label, conteo
ProductCard.test.tsx        13   badge, inventario, CTA, navegación, descuento
CatalogPage.test.tsx         6   skeletons, productos, empty state, error
FilterSidebar.test.tsx      10   categorías, precio, disponibilidad, debounce
ProductDetailPage.test.tsx  17   variantes, carrito, galería, relacionados
CartDrawer.test.tsx         15   apertura/cierre, CRUD items, envío gratis
```

---

## Accesibilidad

| Patrón | Implementación |
|---|---|
| Focus visible | `:focus-visible { outline-2 outline-primary-500 }` global |
| Icon-only buttons | `aria-label` en todos (hamburger, dark toggle, cerrar, +/−) |
| Drawers | `role="dialog" aria-modal="true" aria-label="..."` |
| Cantidad carrito | `aria-live="polite"` en display |
| Imágenes decorativas | `aria-hidden="true"` en thumbnails y SVG icons |
| Rating | `role="img"` con `aria-label` completo |
| Skeletons | `role="status" aria-label="Cargando..."` |
| Filtros categoría | `<fieldset>` + `<legend>` |
| Filtros disponibilidad | `role="group"` + `aria-pressed` |
| Paginación | `<nav aria-label>` + `aria-current="page"` |
| Breadcrumb | `<nav aria-label="Ruta de navegación">` + `<ol>` |

---

## Despliegue en Vercel

### Frontend

| Campo | Valor |
|---|---|
| Root Directory | `frontend` |
| Framework | Vite (auto-detectado) |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Env Variable | `VITE_API_URL=https://nova-store-lake-iota.vercel.app` |

El `vercel.json` incluye el rewrite necesario para que React Router funcione:
```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

### Backend

| Campo | Valor |
|---|---|
| Root Directory | `backend` |
| Framework | Other |
| Build Command | `npm run build` |
| Env Variable | `NODE_ENV=production` |

El `vercel.json` del backend usa `@vercel/node` con `includeFiles: src/**` para bundlear todos los archivos TypeScript en la función serverless.
