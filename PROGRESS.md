# Nova Store — Estado del Proyecto

> Documento vivo para el equipo de desarrollo  
> Última actualización: 2026-05-29 · Fases completadas: **0, 1, 2 de 10**

---

## Estado Rápido

| Fase | Nombre | Estado |
|------|--------|--------|
| 0 | Setup e infraestructura | ✅ Completa |
| 1 | Datos mock y API | ✅ Completa |
| 2 | Design system base | ✅ Completa |
| 3 | Catálogo de productos | 🔜 **Siguiente** |
| 4 | Sistema de filtros | ⏳ Pendiente |
| 5 | Vista detalle del producto | ⏳ Pendiente |
| 6 | Carrito de compras | ⏳ Pendiente |
| 7 | Responsive + Accesibilidad | ⏳ Pendiente |
| 8 | Performance | ⏳ Pendiente |
| 9 | Bonus | ⏳ Pendiente |
| 10 | Documentación final | ⏳ Pendiente |

---

## Cómo Levantar el Proyecto

### Opción A — Docker (recomendado, un solo comando)

```bash
# Desde la raíz del proyecto
docker-compose up
```

- Frontend disponible en: `http://localhost:5173`
- Backend disponible en: `http://localhost:3001`

> El frontend tiene hot-reload activado vía volúmenes montados.

### Opción B — Local sin Docker

```bash
# Terminal 1 — Backend
cd backend
npm install
npm run dev        # Escucha en http://localhost:3001

# Terminal 2 — Frontend
cd frontend
npm install
npm run dev        # Escucha en http://localhost:5173
```

### Comandos útiles

```bash
# Tests unitarios (desde /frontend)
npm test

# Tests con UI interactiva
npm run test:ui

# Tests E2E con Playwright (requiere app corriendo)
npm run test:e2e

# Type check
npm run type-check

# Build de producción
npm run build
```

---

## Lo Que Está Hecho

### Fase 0 — Setup e infraestructura
**Commit:** `a1a0997`

Infraestructura completa. Todo lo que sigue puede construirse directamente sobre esta base sin necesidad de tocar configuración.

**Frontend (`/frontend`)**

- Vite 5 + React 18 + TypeScript en modo estricto (`noUnusedLocals`, `noUnusedParameters`)
- Tailwind CSS con design tokens personalizados:
  - Color primario: `#6C63FF` (violeta) — clases `primary-50` a `primary-950`
  - Color acento: `#FF6584` (coral) — clases `accent-50` a `accent-900`
  - Tipografía: Inter (body) + JetBrains Mono (precios)
  - Animaciones: `shimmer`, `fade-in`, `slide-in-right` ya configuradas en Tailwind
- React Router v6 con lazy loading en todas las páginas
- Zustand para estado global (3 stores ya creados, ver abajo)
- Path alias `@/` apunta a `frontend/src/`
- Vitest + React Testing Library configurados
- Playwright configurado para E2E

**Backend (`/backend`)**

- Node.js + Express + TypeScript
- `tsx watch` para desarrollo con hot-reload
- CORS configurado para `localhost:5173`
- 36 productos mock en 6 categorías con datos realistas
- Filtrado, búsqueda y paginación server-side funcionando

**Docker**

- `docker-compose.yml` en la raíz
- Healthcheck en el backend (`/api/health`) que bloquea el inicio del frontend hasta que el backend esté listo
- Volúmenes montados para hot-reload en ambos servicios

---

### Fase 1 — Datos mock y API
**Commit:** `0320090`

**Backend — endpoints verificados y funcionando:**

| Endpoint | Descripción |
|----------|-------------|
| `GET /api/health` | Healthcheck para Docker |
| `GET /api/categories` | 6 categorías con slug, icono y conteo |
| `GET /api/products` | Productos paginados (default: 12 por página) |
| `GET /api/products?search=` | Búsqueda en nombre, descripción y tags |
| `GET /api/products?category=` | Filtro por slug de categoría |
| `GET /api/products?minPrice=&maxPrice=` | Rango de precios |
| `GET /api/products?status=` | `in_stock` / `low_stock` / `out_of_stock` |
| `GET /api/products?sort=` | `price_asc`, `price_desc`, `rating`, `name`, `newest` |
| `GET /api/products?page=&limit=` | Paginación |
| `GET /api/products/slug/:slug` | Detalle por slug (usado en el frontend) |
| `GET /api/products/:id/related` | 3–4 productos relacionados |

**Frontend — hooks creados en `/frontend/src/hooks/`:**

| Hook | Qué hace |
|------|----------|
| `useProducts()` | Lee `filtersStore`, hace fetch debounced, cancela requests |
| `useProduct(slug)` | Fetch de detalle + relacionados en paralelo |
| `useCategories()` | Fetch de categorías con loading/error state |
| `useCart()` | Wrappea `cartStore`, auto-abre el drawer al agregar |
| `useFilters()` | Re-export de `filtersStore` para uso en componentes |
| `useDebounce(value, delay)` | Debounce genérico (default 300ms) |

---

### Fase 2 — Design system base
**Commit:** `a20c3ce` · **13/13 tests pasando**

Todos los componentes viven en `/frontend/src/components/ui/` y se exportan desde `/frontend/src/components/ui/index.ts`.

**Importación en cualquier componente:**
```tsx
import { Button, Badge, Input, Select, Skeleton, RatingStars, EmptyState } from '@/components/ui'
```

**Componentes disponibles:**

#### `<Button>`
```tsx
<Button variant="primary" size="md" loading={false} iconLeft={<Icon />} fullWidth>
  Añadir al carrito
</Button>
```
- `variant`: `primary` | `secondary` | `ghost` | `outline` | `danger`
- `size`: `sm` | `md` | `lg`
- `loading`: muestra spinner y pone `aria-busy`, deshabilita el botón
- `iconLeft` / `iconRight`: cualquier `ReactNode`
- `fullWidth`: ocupa el 100% del contenedor
- Extiende todos los props nativos de `<button>`

#### `<ProductBadge>` y `<InventoryBadge>`
```tsx
<ProductBadge badge="sale" />           // "Oferta" en coral
<ProductBadge badge="new" />            // "Nuevo" en violeta
<ProductBadge badge="hot" />            // "🔥 Hot" en ámbar
<ProductBadge badge="limited" />        // "Limitado" en violeta oscuro

<InventoryBadge status="in_stock" />             // "En stock" en verde
<InventoryBadge status="low_stock" quantity={5}/> // "Quedan 5" en ámbar
<InventoryBadge status="out_of_stock" />          // "Agotado" en rojo
```

#### `<Input>`
```tsx
<Input
  label="Buscar productos"
  placeholder="Escribe para buscar..."
  iconLeft={<SearchIcon />}
  error="Campo requerido"
  hint="Al menos 3 caracteres"
/>
```
- Genera `id` automático si no se provee
- Conecta `aria-describedby` al mensaje de error o hint
- Soporta `aria-invalid` automático cuando hay error

#### `<Select>`
```tsx
<Select
  label="Ordenar por"
  options={[
    { value: 'newest', label: 'Más recientes' },
    { value: 'price_asc', label: 'Menor precio' },
  ]}
  placeholder="Selecciona..."
/>
```

#### `<Skeleton>`, `<SkeletonProductCard>`, `<SkeletonProductDetail>`
```tsx
<Skeleton className="h-4 w-32 rounded" />   // Línea genérica
<SkeletonProductCard />                       // Forma de tarjeta de producto
<SkeletonProductDetail />                     // Layout de página de detalle
```
Todos tienen `role="status"` y `aria-label="Cargando..."`.

#### `<RatingStars>`
```tsx
<RatingStars average={4.7} count={238} size="md" showCount />
```
- Soporta media estrella (redondeo a 0.5)
- `aria-label` automático: `"4.7 de 5 estrellas, 238 reseñas"`
- `size`: `sm` | `md` | `lg`

#### `<EmptyState>`
```tsx
<EmptyState
  icon="🔍"
  title="Sin resultados"
  description="Intenta con otros filtros o términos de búsqueda."
  action={<Button onClick={resetFilters}>Limpiar filtros</Button>}
/>
```

**Utilidades:**

- `cn(...classes)` en `@/utils/cn` — mergea clases Tailwind sin dependencia de `clsx`
- `formatPrice(amount)` en `@/utils/currency` — formatea precios en COP (`$3.499.000`)
- `discountPercent(original, current)` en `@/utils/currency` — calcula % de descuento

---

## Stores Zustand (ya implementados)

### `cartStore` — `/frontend/src/store/cartStore.ts`
Persiste en `localStorage` bajo la clave `nova-store-cart`.

```ts
const { items, isOpen, addItem, removeItem, updateQuantity,
        clearCart, openCart, closeCart, toggleCart,
        totalItems, subtotal } = useCartStore()
```

### `filtersStore` — `/frontend/src/store/filtersStore.ts`
Estado de todos los filtros activos del catálogo.

```ts
const { search, categories, priceRange, inventoryStatus, sortBy, page,
        setSearch, setCategories, toggleCategory, setPriceRange,
        setInventoryStatus, setSortBy, setPage, resetFilters } = useFiltersStore()
```

### `uiStore` — `/frontend/src/store/uiStore.ts`
Estado de la UI: menú mobile, sidebar de filtros, dark mode (sincronizado con `localStorage` y `prefers-color-scheme`).

```ts
const { isDarkMode, isFilterSidebarOpen, isMobileMenuOpen,
        toggleDarkMode, toggleFilterSidebar, toggleMobileMenu } = useUIStore()
```

---

## Tipos TypeScript (ya definidos)

En `/frontend/src/types/`:

```ts
// product.ts
Product, Category, PaginatedProducts,
ProductVariant, VariantOption, ProductRating, ProductInventory,
InventoryStatus, ProductBadge, VariantType

// cart.ts
CartItem, CartState

// filters.ts
FiltersState, FiltersActions, SortOption
```

---

## Estructura de Archivos Actual

```
nova_store/
├── docker-compose.yml
├── PLANNING.md           ← Plan original con fases
├── PROGRESS.md           ← Este archivo (estado actual del equipo)
│
├── backend/
│   ├── Dockerfile
│   ├── package.json      ← express, cors, tsx (devDep)
│   ├── tsconfig.json
│   └── src/
│       ├── server.ts     ← Entrypoint Express en puerto 3001
│       ├── middleware/
│       │   └── cors.ts
│       ├── routes/
│       │   ├── products.ts    ← GET /api/products* con filtrado
│       │   └── categories.ts  ← GET /api/categories
│       └── data/
│           ├── products.ts    ← 36 productos mock
│           └── categories.ts  ← 6 categorías
│
└── frontend/
    ├── Dockerfile
    ├── index.html
    ├── vite.config.ts         ← alias @/ → src/, test config
    ├── tailwind.config.ts     ← design tokens, animaciones
    ├── tsconfig.app.json      ← strict mode, alias paths
    ├── playwright.config.ts
    └── src/
        ├── main.tsx           ← Entrypoint React
        ├── App.tsx            ← Router raíz con lazy loading
        ├── index.css          ← Tailwind base + componentes globales
        ├── vite-env.d.ts      ← Tipos de import.meta.env
        │
        ├── api/               ← Capa de acceso al backend
        │   ├── client.ts      ← fetch wrapper + ApiError
        │   ├── products.ts    ← productsApi.getAll/getById/getBySlug/getRelated
        │   └── categories.ts  ← categoriesApi.getAll
        │
        ├── store/             ← Estado global Zustand
        │   ├── cartStore.ts   ← Carrito + persistencia localStorage
        │   ├── filtersStore.ts← Filtros del catálogo
        │   └── uiStore.ts     ← UI state + dark mode
        │
        ├── hooks/             ← Custom hooks
        │   ├── useDebounce.ts
        │   ├── useProducts.ts ← Fetch paginado vinculado a filtersStore
        │   ├── useProduct.ts  ← Fetch detalle + relacionados
        │   ├── useCategories.ts
        │   ├── useCart.ts
        │   └── useFilters.ts
        │
        ├── types/             ← Interfaces TypeScript
        │   ├── product.ts
        │   ├── cart.ts
        │   └── filters.ts
        │
        ├── utils/
        │   ├── cn.ts          ← className merger
        │   └── currency.ts    ← formatPrice, discountPercent
        │
        ├── components/
        │   ├── ui/            ← Design system (Fase 2)
        │   │   ├── index.ts   ← Barrel export de todos los componentes UI
        │   │   ├── Button/
        │   │   ├── Badge/
        │   │   ├── Input/
        │   │   ├── Select/
        │   │   ├── Skeleton/
        │   │   ├── RatingStars/
        │   │   └── EmptyState/
        │   ├── layout/
        │   │   └── PageWrapper.tsx  ← Wrapper con loading spinner
        │   ├── product/       ← VACÍO — para construir en Fase 3
        │   ├── filters/       ← VACÍO — para construir en Fase 4
        │   └── cart/          ← VACÍO — para construir en Fase 6
        │
        ├── pages/
        │   ├── CatalogPage/   ← PLACEHOLDER — construir en Fase 3
        │   ├── ProductDetailPage/ ← PLACEHOLDER — construir en Fase 5
        │   └── NotFoundPage/  ← Funcional
        │
        └── tests/
            └── e2e/           ← VACÍO — para Fase 7/8
```

---

## Próximo Paso: Fase 3 — Catálogo de Productos

La Fase 3 es la más visible del proyecto. Al completarla tendremos la pantalla principal funcional con productos reales, cargando desde el backend.

### Qué construir

**1. `Header` y layout de página**
- Logo "Nova Store" con enlace a `/`
- Icono de carrito con badge de cantidad (vinculado a `cartStore.totalItems()`)
- Botón de dark mode (vinculado a `uiStore.toggleDarkMode()`)
- Hamburger en mobile

**2. `ProductCard` — `components/product/ProductCard/`**

Es el componente más reutilizable del proyecto. Debe mostrar:
- Imagen con `loading="lazy"` y fallback de error
- `ProductBadge` si `product.badge` existe (posición: esquina superior izquierda)
- Nombre, categoría
- `RatingStars` con `average` y `count`
- Precio formateado con `formatPrice()` + precio original tachado si hay descuento
- `InventoryBadge` con `status` y `quantity`
- Botón "Añadir al carrito" deshabilitado si `out_of_stock`
- Al hacer clic en la tarjeta (no en el botón) → navega a `/products/:slug`

```tsx
// Interfaz esperada
interface ProductCardProps {
  product: Product
  onAddToCart?: (product: Product) => void
}
```

**3. `ProductGrid` — `components/product/ProductGrid/`**

Grid responsivo que renderiza `ProductCard` o `SkeletonProductCard`:
- Mobile: 1 columna
- Tablet (≥640px): 2 columnas  
- Desktop (≥1024px): 3 columnas
- Wide (≥1280px): 4 columnas

```tsx
interface ProductGridProps {
  products: Product[]
  isLoading: boolean
  skeletonCount?: number  // default: 8
}
```

**4. `CatalogPage` — `pages/CatalogPage/`**

Reemplazar el placeholder actual. Estructura:
```
<Header />
<main>
  <aside>  ← FiltersPanel (Fase 4, dejar espacio)
  <section>
    <ProductGrid />
    <Pagination />
  </section>
</main>
```

Por ahora el filtro lateral puede ser `null` o un placeholder. El foco es que la grid cargue productos reales.

**5. Vincular el carrito**

Al clicar "Añadir al carrito" en `ProductCard`:
```ts
const { addToCart } = useCart()
addToCart(product)   // abre el CartDrawer automáticamente
```

El `CartDrawer` se construye en Fase 6, pero `addToCart` ya funciona y guarda en `localStorage`.

### Tests a escribir en Fase 3

```ts
// ProductCard.test.tsx
- renderiza nombre, precio y rating del producto
- muestra ProductBadge cuando badge existe
- muestra InventoryBadge con el estado correcto
- deshabilita "Añadir al carrito" cuando out_of_stock
- llama onAddToCart al clicar el botón
- navega a /products/:slug al clicar la tarjeta (no el botón)

// CatalogPage.test.tsx  
- muestra skeletons mientras carga
- muestra productos cuando la carga termina
- muestra EmptyState cuando no hay resultados
```

### Patrones a seguir

- Usar `React.memo(ProductCard)` para evitar re-renders cuando otros filtros cambian
- El `onAddToCart` debe venir como prop (no `useCart` directo) para facilitar testing
- La imagen debe manejar `onError` para mostrar un placeholder cuando falla

---

## Convenciones del Proyecto

### Nomenclatura
- Componentes: `PascalCase` en su propio directorio (`Button/Button.tsx`)
- Hooks: `camelCase` con prefijo `use` (`useProducts.ts`)
- Stores: `camelCase` con sufijo `Store` (`cartStore.ts`)
- Tipos: `PascalCase` en archivos separados por dominio
- Utilidades: `camelCase` (`formatPrice`, `cn`)

### Imports
- Siempre usar el alias `@/` para imports desde `src/`:  
  ✅ `import { Button } from '@/components/ui'`  
  ❌ `import { Button } from '../../components/ui'`
- Componentes de un mismo módulo se importan del barrel:  
  ✅ `import { Button, Input } from '@/components/ui'`

### Componentes
- Un componente por archivo
- Props interface arriba del componente, antes del `export`
- `forwardRef` para todos los inputs y elementos interactivos
- No usar `any` — si es necesario, usar `unknown` y validar

### Estilos
- Solo Tailwind — no CSS modules, no estilos inline salvo casos excepcionales
- Usar `cn()` para clases condicionales:  
  `cn('base-class', isActive && 'active-class', className)`
- Clases de dark mode siempre en paralelo:  
  `text-slate-700 dark:text-slate-300`

### Estado
- Estado local de UI en `useState`
- Estado que cruza múltiples componentes en Zustand
- No duplicar estado que ya está en un store

---

## Variables de Entorno

```bash
# frontend/.env (ya creado, no commiteado)
VITE_API_URL=http://localhost:3001

# Para Docker, el compose.yml inyecta estas variables automáticamente
```

---

## Testing

```bash
# Todos los tests (desde /frontend)
npm test

# Watch mode
npm run test -- --watch

# Con cobertura
npm run test:coverage

# Solo un archivo
npm test -- Button.test.tsx
```

**Estado actual:** 13/13 tests pasando  
**Archivos con tests:** `Button.test.tsx`, `RatingStars.test.tsx`  
**Sin tests aún:** hooks, stores, páginas (pendientes de Fase 3 en adelante)
