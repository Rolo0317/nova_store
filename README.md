# Nova Store

> Prueba técnica — Desarrollador Web Senior · Locatel · 2026

Tienda en línea moderna construida con React 18, TypeScript y Node.js. Incluye catálogo con filtros avanzados, vista de detalle, carrito persistente, dark mode y diseño responsive.

---

## Inicio rápido

### Opción A — Docker (recomendado)

```bash
# Un solo comando levanta backend + frontend
docker-compose up
```

- Frontend → http://localhost:5173
- Backend API → http://localhost:3001

> Hot-reload activado en ambos servicios vía volúmenes montados.

### Opción B — Local sin Docker

```bash
# Terminal 1 — Backend (Node.js + Express)
cd backend
npm install
npm run dev          # escucha en :3001

# Terminal 2 — Frontend (Vite + React)
cd frontend
npm install
npm run dev          # escucha en :5173
```

---

## Scripts disponibles

```bash
# Desde /frontend
npm test                # Vitest en modo watch
npm test -- --run       # Vitest (una sola pasada, CI)
npm run test:coverage   # Cobertura con v8
npm run test:e2e        # Playwright E2E (requiere app corriendo)
npm run build           # tsc + vite build (producción)
npm run type-check      # Solo verificación de tipos

# Desde /backend
npm run dev             # tsx watch (hot-reload)
npm run build           # tsc
npm start               # node dist/server.js
```

---

## Funcionalidades

| Área | Detalle |
|------|---------|
| **Catálogo** | Grid responsive (1→2→3→4 cols), skeleton loaders, paginación |
| **Filtros** | Búsqueda con debounce, categoría multi-select, rango de precio (COP), disponibilidad, ordenamiento — todos sincronizados en la URL |
| **Filtros mobile** | Drawer deslizante desde la izquierda con backdrop y scroll lock |
| **Detalle de producto** | Galería de imágenes con thumbnails, selector de variantes (color/talla/almacenamiento), productos relacionados |
| **Carrito** | Drawer slide-in desde la derecha, cantidad editable con límite de stock, progreso hacia envío gratis ($500.000 COP), persistencia en `localStorage` |
| **Dark mode** | Toggle en el header, sincronizado con `localStorage` y `prefers-color-scheme`, sin flash en el primer render |
| **Toast** | Feedback visual al añadir al carrito, auto-expira en 2.5 s |
| **Responsive** | Breakpoints 320 / 768 / 1280 px, hamburger menu móvil, sidebar → drawer en mobile |
| **Accesibilidad** | `role="dialog"` en drawers, `aria-modal`, `aria-live` en cantidad, `aria-label` en botones icon-only, `focus-visible:ring` en todos los interactivos |
| **PWA** | Manifest + meta tags Apple/OG, `display: standalone` |

---

## Stack técnico

### Frontend

| Tecnología | Versión | Rol |
|---|---|---|
| React | 18.3 | UI |
| TypeScript | 5.4 (strict) | Tipado estático |
| Vite | 5.2 | Build tool / dev server |
| Tailwind CSS | 3.4 | Estilos utility-first |
| Zustand | 4.5 | Estado global |
| React Router | 6.23 | Routing + lazy loading |
| Vitest | 1.6 | Tests unitarios e integración |
| React Testing Library | 16 | Tests de componentes |
| Playwright | 1.44 | Tests E2E |

### Backend

| Tecnología | Versión | Rol |
|---|---|---|
| Node.js | 20 | Runtime |
| Express | 4 | HTTP server |
| TypeScript | 5.4 | Tipado estático |
| tsx | — | Hot-reload en desarrollo |

---

## API Backend

Base URL: `http://localhost:3001`

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/api/health` | Healthcheck Docker |
| `GET` | `/api/categories` | 6 categorías con slug, icono y conteo |
| `GET` | `/api/products` | Productos paginados con filtros |
| `GET` | `/api/products/slug/:slug` | Detalle por slug |
| `GET` | `/api/products/:id/related` | 3–4 productos relacionados |

**Query params de `/api/products`:**
`search`, `category`, `minPrice`, `maxPrice`, `status`, `sort` (`price_asc` \| `price_desc` \| `rating` \| `name` \| `newest`), `page`, `limit`

---

## Estructura del proyecto

```
nova_store/
├── docker-compose.yml
├── README.md
├── decisiones.md
├── ia.md
│
├── backend/
│   └── src/
│       ├── server.ts          # Express en puerto 3001
│       ├── routes/            # products.ts · categories.ts
│       ├── middleware/cors.ts
│       └── data/              # 36 productos mock · 6 categorías
│
└── frontend/
    └── src/
        ├── api/               # fetch wrapper + endpoints
        ├── store/             # cartStore · filtersStore · uiStore
        ├── hooks/             # useProducts · useCart · useFilters…
        ├── components/
        │   ├── ui/            # Button · Badge · Input · Select · Skeleton…
        │   ├── layout/        # Header · CartIcon · PageWrapper
        │   ├── product/       # ProductCard · ProductGrid · ProductGallery · VariantSelector
        │   ├── filters/       # FilterSidebar · FilterDrawer · SearchBar · CategoryFilter…
        │   └── cart/          # CartDrawer · CartItem · CartSummary · QuantityControl
        ├── pages/             # CatalogPage · ProductDetailPage · NotFoundPage
        ├── types/             # product.ts · cart.ts · filters.ts
        └── utils/             # cn · currency
```

---

## Tests

```
75/75 tests pasando en 7 archivos:

  Button.test.tsx           8 tests   — variantes, tamaños, estados loading/disabled
  RatingStars.test.tsx      5 tests   — media estrella, aria-label, conteo
  ProductCard.test.tsx     13 tests   — badge, inventario, CTA, navegación, descuento
  CatalogPage.test.tsx      6 tests   — skeletons, productos, empty state, error
  FilterSidebar.test.tsx   10 tests   — categorías, precio, disponibilidad, debounce
  ProductDetailPage.test.tsx 17 tests — variantes, carrito, galería, relacionados
  CartDrawer.test.tsx      15 tests   — apertura/cierre, CRUD items, envío gratis
```

---

## Bundle de producción

```
index.js (React + Router + Zustand)  190 kB  →  62 kB gzip
CatalogPage.js                        16 kB  →   5 kB gzip
useCart.js (componentes cart)         16 kB  →   5 kB gzip
ProductDetailPage.js                  10 kB  →  3.5 kB gzip
index.css (Tailwind purgado)          33 kB  →   6 kB gzip
NotFoundPage.js                      0.5 kB  →  0.3 kB gzip
─────────────────────────────────────────────────────────────
Carga inicial total (gzip)                    ~73 kB
```

---

## Variables de entorno

```bash
# frontend/.env  (no commiteado)
VITE_API_URL=http://localhost:3001

# En Docker, el compose.yml inyecta estas variables automáticamente
```

---

## Decisiones técnicas

Ver [decisiones.md](./decisiones.md) para el razonamiento detrás de las elecciones de arquitectura.

## Uso de IA

Ver [ia.md](./ia.md) para el detalle de cómo se utilizaron herramientas de IA en el desarrollo.
