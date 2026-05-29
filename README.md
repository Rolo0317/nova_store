# Nova Store

> Prueba técnica — Desarrollador Web Senior · Locatel · 2026

Tienda en línea moderna construida con React 18, TypeScript y Node.js. Catálogo con filtros avanzados, vista de detalle de producto, carrito persistente, dark mode, diseño responsive y despliegue en producción en Vercel.

---

## Demo en producción

| Servicio | URL |
|---|---|
| **Frontend** | https://nova-store-frontend.vercel.app *(disponible tras despliegue)* |
| **Backend API** | https://nova-store-lake-iota.vercel.app |
| **Health check** | https://nova-store-lake-iota.vercel.app/api/health |
| **Repositorio** | https://github.com/Rolo0317/nova_store |

---

## Inicio rápido — local

### Opción A — Docker (un solo comando)

```bash
# Desde la raíz del proyecto
docker-compose up
```

- Frontend → http://localhost:5173
- Backend API → http://localhost:3001

> Hot-reload activado en ambos servicios vía volúmenes montados.

### Opción B — Sin Docker

```bash
# Terminal 1 — Backend
cd backend
npm install
npm run dev          # :3001

# Terminal 2 — Frontend
cd frontend
npm install
npm run dev          # :5173
```

---

## Scripts

```bash
# Desde /frontend
npm test              # Vitest modo watch
npm test -- --run     # Una sola pasada (CI)
npm run build         # tsc + vite build producción
npm run type-check    # Solo verificación de tipos

# Desde /backend
npm run dev           # tsx watch — hot-reload
npm run build         # tsc → dist/
npm start             # node dist/server.js
```

---

## Funcionalidades

| Área | Detalle |
|---|---|
| **Catálogo** | Grid responsive 1→2→3→4 cols · skeleton loaders · paginación |
| **Filtros** | Búsqueda con debounce · categoría multi-select · rango de precio COP · disponibilidad · ordenamiento — todos en la URL |
| **Filtros mobile** | Drawer lateral deslizante con backdrop y scroll lock |
| **Detalle de producto** | Galería de imágenes con thumbnails · selector de variantes (color/talla/almacenamiento) · productos relacionados |
| **Carrito** | Drawer slide-in · cantidad editable con límite de stock · envío gratis >$500.000 COP · persistencia en `localStorage` |
| **Dark mode** | Toggle en header · sincronizado con `localStorage` y `prefers-color-scheme` · sin flash en el primer render |
| **Toast** | Feedback al añadir al carrito · auto-expira en 2.5 s |
| **Responsive** | 320 / 768 / 1280 px · hamburger menu · sidebar → drawer en mobile |
| **Accesibilidad** | `role="dialog"` · `aria-modal` · `aria-live` · `aria-label` en icon-only · `focus-visible:ring` |
| **PWA** | Web app manifest · meta tags Apple/OG · `display: standalone` |
| **Despliegue** | Backend en Vercel serverless · frontend Vite en Vercel |

---

## Stack técnico

### Frontend

| Tecnología | Versión | Rol |
|---|---|---|
| React | 18.3 | UI |
| TypeScript | 5.4 (strict) | Tipado estático |
| Vite | 5.2 | Build tool / dev server |
| Tailwind CSS | 3.4 | Estilos utility-first con design tokens |
| Zustand | 4.5 | Estado global (carrito, filtros, UI) |
| React Router | 6.23 | Routing + lazy loading por páginas |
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

### Infraestructura

| Servicio | Uso |
|---|---|
| **Vercel** | Despliegue de frontend (Vite) y backend (serverless Node.js) |
| **Docker** | Desarrollo local con `docker-compose up` |
| **GitHub** | Control de versiones y CI/CD con Vercel |

---

## API Backend

Base URL producción: `https://nova-store-lake-iota.vercel.app`
Base URL local: `http://localhost:3001`

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/` | Info de la API y endpoints disponibles |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/categories` | 6 categorías con slug, icono SVG y conteo |
| `GET` | `/api/products` | Productos paginados con filtros completos |
| `GET` | `/api/products/slug/:slug` | Detalle por slug |
| `GET` | `/api/products/:id/related` | Productos relacionados |

**Query params de `/api/products`:**
`search`, `category`, `minPrice`, `maxPrice`, `status`, `sort` (`price_asc` | `price_desc` | `rating` | `name` | `newest`), `page`, `limit`

---

## Diseño

### Tipografía

- **Space Grotesk** — cuerpo y UI (400 · 500 · 600 · 700)
- **DM Mono** — precios y valores numéricos (400 · 500)

### Paleta de colores

| Token | Hex | Uso |
|---|---|---|
| `primary-500` | `#6C63FF` | CTA principal, logo, activos |
| `accent-400` | `#FF6584` | Badges de descuento, ofertas |
| `slate-50/950` | — | Fondos claro/oscuro |
| `emerald-*` | — | Stock disponible, envío gratis |
| `amber-*` | — | Stock bajo, badges Hot |

### Animaciones

- **fade-in** — 0.45 s spring · `fill-mode: both` · stagger 55 ms/tarjeta
- **slide-in-right** — 0.3 s ease-out (CartDrawer)
- **shimmer** — 1.6 s infinito (skeletons de carga)

---

## Estructura del proyecto

```
nova_store/
├── docker-compose.yml
├── README.md          ← Este archivo
├── FRONTEND.md        ← Documentación técnica del frontend
├── PROGRESS.md        ← Estado de fases de desarrollo
├── decisiones.md      ← Decisiones de arquitectura y trade-offs
├── ia.md              ← Transparencia sobre uso de IA
│
├── backend/           ← Express API · serverless en Vercel
│   ├── vercel.json    ← Configuración serverless
│   └── src/
│       ├── server.ts      # App Express (exporta app para Vercel)
│       ├── middleware/    # CORS con soporte .vercel.app
│       ├── routes/        # products · categories
│       └── data/          # 36 productos mock · 6 categorías
│
└── frontend/          ← Vite + React · desplegado en Vercel
    ├── vercel.json    ← Rewrite para React Router SPA
    ├── .env.production
    └── src/
        ├── api/           # fetch wrapper + endpoints
        ├── store/         # cartStore · filtersStore · uiStore
        ├── hooks/         # useProducts · useCart · useFilters…
        ├── components/
        │   ├── ui/        # Design system: Button · Badge · Skeleton…
        │   ├── layout/    # Header con logo shield · CartIcon
        │   ├── product/   # ProductCard · ProductGrid · ProductGallery
        │   ├── filters/   # FilterSidebar · FilterDrawer · SearchBar…
        │   └── cart/      # CartDrawer · CartItem · CartSummary
        └── pages/         # CatalogPage · ProductDetailPage · NotFoundPage
```

---

## Tests

```
Unitarios e integración — Vitest + RTL: 75/75  (7 archivos)

  Button.test.tsx             8   variantes, tamaños, loading, disabled
  RatingStars.test.tsx        5   media estrella, aria-label, conteo
  ProductCard.test.tsx       13   badge, inventario, CTA, navegación, descuento
  CatalogPage.test.tsx        6   skeletons, productos, empty state, error
  FilterSidebar.test.tsx     10   categorías, precio, disponibilidad, debounce
  ProductDetailPage.test.tsx 17   variantes, carrito, galería, relacionados
  CartDrawer.test.tsx        15   apertura/cierre, CRUD items, envío gratis

E2E — Playwright: 25/25  (3 archivos · Chromium + Mobile Chrome)

  catalog.spec.ts         8   carga inicial sin interacción, filtros, búsqueda,
                               URL sync, mobile drawer, empty state, navegación
  product-detail.spec.ts  9   galería, breadcrumb, carrito, favoritos, vistos recientemente
  cart.spec.ts            8   agregar/eliminar/cantidades, persistencia localStorage,
                               envío gratis, Quick View modal, Escape key
─────────────────────────────────────────────────
Total: 100/100 tests
```

---

## Bundle de producción

```
index.js    (React + Router + Zustand)  191 kB → 62 kB gzip
CatalogPage.js                           20 kB →  6 kB gzip
useCart.js  (cart components)            18 kB →  6 kB gzip
ProductDetailPage.js                     10 kB →  3 kB gzip
index.css   (Tailwind purgado)           34 kB →  6 kB gzip
NotFoundPage.js                         0.5 kB → 0.3 kB gzip
─────────────────────────────────────────────────
Carga inicial total (gzip)                ~73 kB
```

---

## Variables de entorno

```bash
# frontend/.env.production  (en Vercel: VITE_API_URL)
VITE_API_URL=https://nova-store-lake-iota.vercel.app

# backend — configurar en el dashboard de Vercel
FRONTEND_URL=https://tu-frontend.vercel.app
NODE_ENV=production
```

---

## Tradeoffs principales

| Decisión | Elegido | Alternativa descartada | Por qué |
|---|---|---|---|
| Framework | Vite + React SPA | Next.js | No requiere SSR; más fácil de dockerizar; foco en frontend puro |
| Estado global | Zustand | Redux Toolkit | 1 kB gzip, cero boilerplate, API limpia con selectors |
| Estilos | Tailwind CSS | CSS Modules / Styled Components | Velocidad de desarrollo, design tokens centralizados, purging |
| Filtros | Sincronizados en URL | Solo en memoria | Shareables, persistentes en refresh, compatibles con botón Atrás |
| CartDrawer | Global en App.tsx | Por página | Persiste entre rutas sin desmontarse |
| FilterDrawer | En CatalogPage | Global | Solo relevante en catálogo; evita queries innecesarias en detalle |
| Imágenes | loremflickr por keyword | picsum.photos numérico | picsum devuelve paisajes aleatorios; loremflickr filtra por contenido real |
| Despliegue | Dos proyectos Vercel | Monorepo Vercel | Mejor aislamiento de configuraciones y variables de entorno |

Ver [decisiones.md](./decisiones.md) para el razonamiento completo de cada decisión, incluyendo accesibilidad, performance, testing y qué haría con más tiempo.

## Uso de IA

Ver [ia.md](./ia.md) — prompts reales utilizados, qué fue generado con IA, qué fue modificado manualmente y reflexiones sobre el flujo de trabajo.
