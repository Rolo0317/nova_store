# Nova Store — Plan de Desarrollo

> Prueba Técnica Locatel · Desarrollador Web Senior  
> Fecha: 2026-05-29 · Tiempo estimado: 6 horas

---

## Stack Elegido

| Capa | Tecnología | Justificación |
|------|-----------|---------------|
| Frontend | **Vite + React + TypeScript** | Build ultrarrápido, ecosistema maduro, tipado estático |
| Estilos | **Tailwind CSS** | Utility-first, responsive integrado, design tokens |
| Estado global | **Zustand** | Mínimo boilerplate, sin Provider hell, tipado limpio |
| Routing | **React Router v6** | Estándar de facto React, lazy loading nativo |
| Backend | **Node.js + Express** | Liviano, ideal para mock API |
| Testing | **Vitest + React Testing Library + Playwright** | Vitest comparte config de Vite, RTL para integración |
| Contenedores | **Docker + docker-compose** | Un comando levanta todo |

---

## Estructura de Directorios

```
nova_store/
├── docker-compose.yml              # Orquesta frontend + backend
├── PLANNING.md                     # Este archivo
├── README.md
├── decisiones.md
├── ia.md
│
├── frontend/                       # App Vite + React + TS
│   ├── Dockerfile
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   ├── postcss.config.js
│   ├── package.json
│   ├── playwright.config.ts
│   │
│   ├── public/
│   │   └── icons/                  # PWA icons (bonus)
│   │
│   └── src/
│       ├── main.tsx                # Entrypoint
│       ├── App.tsx                 # Router raíz
│       ├── vite-env.d.ts
│       │
│       ├── assets/                 # Imágenes estáticas locales
│       │
│       ├── types/                  # Interfaces/tipos globales
│       │   ├── product.ts
│       │   ├── cart.ts
│       │   └── filters.ts
│       │
│       ├── api/                    # Capa de acceso a datos
│       │   ├── client.ts           # Fetch wrapper con manejo de errores
│       │   ├── products.ts         # Endpoints de productos
│       │   └── categories.ts       # Endpoints de categorías
│       │
│       ├── store/                  # Estado global Zustand
│       │   ├── cartStore.ts        # Carrito
│       │   ├── filtersStore.ts     # Filtros activos
│       │   └── uiStore.ts          # UI state (sidebar abierto, etc.)
│       │
│       ├── hooks/                  # Custom hooks
│       │   ├── useProducts.ts      # Fetch + cache de productos
│       │   ├── useProduct.ts       # Detalle de producto
│       │   ├── useCart.ts          # Acciones del carrito
│       │   ├── useFilters.ts       # Leer/escribir filtros
│       │   └── useDebounce.ts      # Debounce para búsqueda
│       │
│       ├── components/             # Componentes reutilizables (UI)
│       │   ├── ui/                 # Primitivos del design system
│       │   │   ├── Button/
│       │   │   │   ├── Button.tsx
│       │   │   │   └── Button.test.tsx
│       │   │   ├── Badge/
│       │   │   ├── RatingStars/
│       │   │   ├── Skeleton/
│       │   │   ├── Input/
│       │   │   ├── Select/
│       │   │   ├── Slider/         # Rango de precio
│       │   │   └── EmptyState/
│       │   │
│       │   ├── layout/             # Estructura de página
│       │   │   ├── Header/
│       │   │   │   ├── Header.tsx
│       │   │   │   └── CartIcon.tsx
│       │   │   ├── Footer/
│       │   │   └── PageWrapper.tsx
│       │   │
│       │   ├── product/            # Componentes de producto
│       │   │   ├── ProductCard/
│       │   │   │   ├── ProductCard.tsx
│       │   │   │   └── ProductCard.test.tsx
│       │   │   ├── ProductGrid/
│       │   │   ├── ProductImage/   # Lazy load + fallback
│       │   │   ├── ProductBadge/
│       │   │   └── RelatedProducts/
│       │   │
│       │   ├── filters/            # Sistema de filtros
│       │   │   ├── FilterSidebar/
│       │   │   ├── SearchBar/
│       │   │   ├── CategoryFilter/
│       │   │   ├── PriceRangeFilter/
│       │   │   ├── SortSelect/
│       │   │   └── InventoryFilter/
│       │   │
│       │   └── cart/               # Carrito
│       │       ├── CartDrawer/
│       │       ├── CartItem/
│       │       ├── CartSummary/
│       │       └── QuantityControl/
│       │
│       ├── pages/                  # Páginas (lazy loaded)
│       │   ├── CatalogPage/
│       │   │   ├── CatalogPage.tsx
│       │   │   └── CatalogPage.test.tsx
│       │   ├── ProductDetailPage/
│       │   │   ├── ProductDetailPage.tsx
│       │   │   └── ProductDetailPage.test.tsx
│       │   ├── NotFoundPage/
│       │   └── ErrorPage/
│       │
│       ├── utils/                  # Utilidades puras
│       │   ├── currency.ts         # Formateo de precios
│       │   ├── filters.ts          # Lógica de filtrado/ordenamiento
│       │   └── inventory.ts        # Helpers de stock
│       │
│       └── tests/
│           └── e2e/                # Tests Playwright
│               ├── catalog.spec.ts
│               ├── product-detail.spec.ts
│               └── cart.spec.ts
│
└── backend/                        # Mock API Node.js + Express
    ├── Dockerfile
    ├── package.json
    ├── tsconfig.json
    │
    └── src/
        ├── server.ts               # Entrypoint Express
        ├── routes/
        │   ├── products.ts         # GET /products, GET /products/:id
        │   └── categories.ts       # GET /categories
        ├── middleware/
        │   └── cors.ts
        └── data/
            ├── products.ts         # 30–40 productos mock
            └── categories.ts
```

---

## Modelo de Datos

### Producto
```typescript
interface Product {
  id: string
  name: string
  slug: string
  description: string
  longDescription: string
  price: number
  originalPrice?: number          // Para badge de descuento
  category: string
  images: string[]                // Mínimo 3 imágenes por producto
  rating: {
    average: number               // 0–5
    count: number
  }
  inventory: {
    status: 'in_stock' | 'low_stock' | 'out_of_stock'
    quantity: number
  }
  variants: ProductVariant[]      // Color, talla, etc.
  badge?: 'new' | 'sale' | 'hot' | 'limited'
  tags: string[]
  relatedIds: string[]
}

interface ProductVariant {
  type: 'color' | 'size' | 'storage'
  options: VariantOption[]
}

interface VariantOption {
  label: string
  value: string
  available: boolean
}
```

### Carrito
```typescript
interface CartItem {
  productId: string
  product: Product
  quantity: number
  selectedVariants: Record<string, string>
}

interface CartState {
  items: CartItem[]
  isOpen: boolean
}
```

### Filtros
```typescript
interface FiltersState {
  search: string
  categories: string[]
  priceRange: [number, number]
  inventoryStatus: InventoryStatus | 'all'
  sortBy: 'price_asc' | 'price_desc' | 'rating' | 'name' | 'newest'
}
```

---

## API Backend (Mock)

| Método | Ruta | Query params | Descripción |
|--------|------|-------------|-------------|
| GET | `/api/products` | `search`, `category`, `minPrice`, `maxPrice`, `status`, `sort`, `page`, `limit` | Lista paginada |
| GET | `/api/products/:id` | — | Detalle de producto |
| GET | `/api/products/:id/related` | — | Productos relacionados |
| GET | `/api/categories` | — | Lista de categorías |
| GET | `/api/health` | — | Healthcheck Docker |

---

## Fases de Desarrollo

### Fase 0 — Setup (30 min)
- [ ] Migrar estructura: mover contenido actual de `/` a `/frontend/`
- [ ] Crear `/backend/` con Express + TypeScript
- [ ] Configurar `docker-compose.yml`
- [ ] Instalar dependencias: React, React Router, Zustand, Tailwind
- [ ] Configurar Vitest + React Testing Library
- [ ] Configurar Playwright
- [ ] Git init + primer commit
- [ ] Definir design tokens en Tailwind (colores, fuentes)

### Fase 1 — Datos mock y API (30 min)
- [ ] Crear 35 productos mock con imágenes de Unsplash/Picsum
- [ ] Crear 6 categorías (Electrónica, Ropa, Hogar, Deportes, Libros, Accesorios)
- [ ] Implementar rutas Express con filtrado/paginación
- [ ] Test de endpoints con curl/Insomnia

### Fase 2 — Design system base (30 min)
- [ ] Tokens de color (primario, neutros, semánticos)
- [ ] Componentes UI: Button, Badge, Input, Select, Skeleton, RatingStars, EmptyState
- [ ] Tests unitarios de componentes UI críticos

### Fase 3 — Catálogo de productos (60 min)
- [ ] `useProducts` hook con fetch + loading/error states
- [ ] `ProductCard` con imagen lazy, badge, CTA, rating, estado inventario
- [ ] `ProductGrid` con layout responsivo (1/2/3/4 cols)
- [ ] Skeleton loaders mientras carga
- [ ] Empty state cuando no hay resultados

### Fase 4 — Sistema de filtros (45 min)
- [ ] `filtersStore` Zustand
- [ ] `SearchBar` con debounce 300ms
- [ ] `CategoryFilter` multi-select
- [ ] `PriceRangeFilter` slider dual
- [ ] `SortSelect` dropdown
- [ ] `InventoryFilter` toggle
- [ ] Filtros aplicados en query params URL (shareable links)
- [ ] Tests de integración del sistema de filtros

### Fase 5 — Vista detalle del producto (45 min)
- [ ] Ruta `/products/:slug`
- [ ] Galería de imágenes con thumbnail selector
- [ ] Selector de variantes (color/talla)
- [ ] Rating display
- [ ] Badge de stock
- [ ] Botón agregar al carrito
- [ ] Sección productos relacionados (carousel o grid)

### Fase 6 — Carrito de compras (45 min)
- [ ] `cartStore` Zustand con persistencia localStorage
- [ ] `CartDrawer` deslizable desde la derecha
- [ ] `CartItem` con imagen, nombre, variantes, cantidad, precio
- [ ] `QuantityControl` +/- con límite de stock
- [ ] `CartSummary` con subtotal, envío, total
- [ ] Animación al agregar ítem (badge counter)
- [ ] Feedback visual "añadido al carrito"

### Fase 7 — Responsive + Accesibilidad (30 min)
- [ ] Breakpoints: mobile (320px), tablet (768px), desktop (1280px)
- [ ] Header con hamburger menu en mobile
- [ ] Filtros en drawer en mobile
- [ ] Focus states visibles en todos los interactivos
- [ ] aria-labels en botones icon-only
- [ ] Roles semánticos correctos (main, nav, aside, article)
- [ ] Contraste WCAG AA mínimo

### Fase 8 — Performance (20 min)
- [ ] Code splitting por rutas (lazy + Suspense)
- [ ] Imágenes con loading="lazy" + width/height definidos
- [ ] Memoización de listas con useMemo
- [ ] Evitar re-renders con React.memo en ProductCard
- [ ] Verificar bundle size con `vite build --report`

### Fase 9 — Bonus (si sobra tiempo)
- [ ] Dark mode con Tailwind `dark:` + localStorage
- [ ] Skeleton loaders avanzados (shimmer animation)
- [ ] Infinite scroll en catálogo
- [ ] Animaciones con Framer Motion
- [ ] PWA manifest + service worker básico

### Fase 10 — Documentación y entrega (20 min)
- [ ] README.md completo
- [ ] decisiones.md
- [ ] ia.md
- [ ] Revisión de commits (mensajes claros, frecuentes)
- [ ] Limpieza de código y TODOs

---

## Docker Compose

```yaml
# Un solo comando: docker-compose up
services:
  backend:
    build: ./backend
    ports: ["3001:3001"]
    environment:
      NODE_ENV: development

  frontend:
    build: ./frontend
    ports: ["5173:5173"]
    depends_on: [backend]
    environment:
      VITE_API_URL: http://backend:3001
```

---

## Design Tokens (Tailwind)

```
Primario:   #6C63FF  (violeta moderno)
Secundario: #FF6584  (coral acento)
Neutros:    slate-50 → slate-900
Success:    emerald-500
Warning:    amber-500
Error:      red-500

Tipografía:
  Headings: Inter (variable)
  Body:     Inter
  Mono:     JetBrains Mono (precios)

Espaciado base: 4px
Border radius:  8px cards, 12px modales, 999px pills
```

---

## Estrategia de Testing

| Nivel | Herramienta | Qué cubre |
|-------|------------|-----------|
| Unitario | Vitest | Utilidades puras (filtros, currency), componentes UI aislados |
| Integración | Vitest + RTL | ProductCard interacciones, CartStore acciones, FilterSystem |
| E2E | Playwright | Flujo catálogo→detalle→carrito, filtros persistentes en URL |

**Prioridad:** integración > unitario > E2E (tiempo limitado)

---

## Decisiones Clave

1. **Vite + React en vez de Next.js**: La prueba no requiere SSR. Vite puro es más fácil de dockerizar y mantiene el foco en frontend SPA.

2. **Zustand en vez de Redux**: Menos boilerplate, mejor DX, suficiente para el scope de la prueba.

3. **Tailwind en vez de CSS Modules/Styled Components**: Velocidad de desarrollo superior en UI responsive, design tokens centralizados.

4. **Filtros en URL (query params)**: Los filtros se reflejan en la URL para que sean compartibles y sobrevivan refreshes, sin costo extra.

5. **Mock API en backend en vez de JSON Server**: Mayor control para paginación, filtrado server-side y headers CORS correctos.

6. **Imágenes de Picsum/Unsplash**: URLs externas evitan subir binarios al repo y simulan CMS real.

---

## Riesgos y Mitigaciones

| Riesgo | Mitigación |
|--------|-----------|
| Tiempo ajustado para testing E2E | Priorizar tests de integración con RTL |
| Imágenes externas lentas | `loading="lazy"` + placeholder blur |
| Docker networking entre servicios | Usar nombre de servicio como hostname en compose |
| Tipado complejo del carrito con variantes | Tipos bien definidos en `/types/` desde Fase 0 |

---

## Checklist de Entrega

- [ ] Funcionalidades obligatorias completas (catálogo, filtros, detalle, carrito, responsive)
- [ ] Git history con commits frecuentes y descriptivos
- [ ] Docker compose funcional (`docker-compose up`)
- [ ] README.md, decisiones.md, ia.md presentes
- [ ] Tests pasando (`npm test`)
- [ ] Build sin errores (`npm run build`)
- [ ] Sin console.log en producción
- [ ] Sin `any` en TypeScript (salvo casos justificados)
