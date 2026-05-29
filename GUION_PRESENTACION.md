# Nova Store — Guion de Presentación
> Script para explicar el proyecto modulo a modulo · Prueba técnica Locatel

---

## ESTRUCTURA SUGERIDA DE LA PRESENTACIÓN

```
1. Apertura           (1 min)  — qué es y por qué se tomaron las decisiones clave
2. Repositorio Git    (1 min)  — historia del proyecto, commits, organización
3. Arquitectura       (2 min)  — estructura de carpetas, separación de capas
4. Demo en vivo       (8 min)  — recorrer la app por módulos
5. Código clave       (3 min)  — mostrar 2-3 decisiones técnicas en el editor
6. Testing            (2 min)  — Vitest + Playwright
7. Despliegue         (1 min)  — Vercel backend + frontend
8. Cierre             (1 min)  — qué haría con más tiempo
```

---

## 1. APERTURA

> *Arrancar con el contexto, no con el código.*

**Lo que puedes decir:**

"Nova Store es una experiencia de ecommerce moderna construida en React 18 con TypeScript estricto,
Tailwind CSS, Zustand para el estado global y Node.js + Express como API mock en el backend.

La tomé como si fuera un proyecto real de producción: decisiones de arquitectura documentadas,
testing en tres niveles, deploy funcional en Vercel, accesibilidad WCAG 2.1 y animaciones con
Framer Motion.

Empecemos por el repositorio para que vean cómo evolucionó el proyecto."

---

## 2. REPOSITORIO GIT

> *Abrir GitHub: https://github.com/Rolo0317/nova_store*

**Lo que puedes decir:**

"El proyecto tiene 34 commits que siguen la evolución real del desarrollo.
Pueden ver que arranca con el setup de infraestructura — Vite, TypeScript, Docker, Zustand —
y va progresando fase por fase: design system, catálogo, filtros, carrito, responsive,
performance, hasta llegar al deploy y las funcionalidades premium.

Los mensajes de commit son descriptivos y en español porque así los pedí durante el desarrollo:
cada commit explica el *por qué* del cambio, no solo el *qué*.

Los archivos de documentación están en la raíz del repo:
- README.md: todo para levantar el proyecto
- decisiones.md: las 15 decisiones arquitectónicas con sus trade-offs
- ia.md: qué usé de IA, con qué prompts y qué modifiqué manualmente"

---

## 3. ARQUITECTURA

> *Abrir el editor de código, mostrar la carpeta `frontend/src/`*

**Lo que puedes decir:**

"La arquitectura del frontend sigue un patrón que llamo *feature-first dentro de domain-first*.

Hay una separación clara de capas:

```
api/        →  solo fetch, tipado de respuestas, manejo de errores HTTP
store/      →  estado global Zustand, uno por dominio: cart, filters, ui
hooks/      →  lógica de negocio reutilizable sin JSX
types/      →  interfaces TypeScript compartidas entre capas
components/ →  tres niveles: ui (primitivos), layout, domain (product/filters/cart)
pages/      →  ensamblado de componentes, lazy-loaded por ruta
```

El diseño system en `components/ui/` es completamente agnóstico al dominio.
El `Button` no sabe nada del carrito. El `ProductCard` no sabe nada de los filtros.
Cada capa solo conoce la que está debajo.

Esto hace que agregar, por ejemplo, una página de 'Órdenes' sea trivial: solo necesita
importar los stores y componentes ya existentes sin tocar nada más."

---

## 4. DEMO EN VIVO

> *Abrir http://localhost:5173 en el navegador (o la URL de Vercel)*

---

### 4.1 Carga inicial y catálogo

**Lo que puedes decir:**

"Lo primero que noto al entrar es que los productos cargan automáticamente, sin necesidad
de ninguna interacción del usuario. Esto fue un bug real que tuve que diagnosticar:

En React StrictMode los componentes montan dos veces. Había un `prevKeyRef` en el hook
`useProducts` que bloqueaba el segundo montaje — el fetch nunca se ejecutaba. La solución
fue eliminar ese ref y confiar en el array de dependencias del `useEffect`.

Las tarjetas aparecen con una animación escalonada — 55ms de delay por cada tarjeta —
usando Framer Motion con `fill-mode: both`. Esto evita que todas aparezcan al mismo tiempo
y da sensación de fluidez."

> *Hacer scroll lento para mostrar el efecto stagger*

"Cada tarjeta muestra:
- Imagen del producto con lazy loading y fallback SVG si falla
- Badge promocional (Nuevo, Oferta, Hot, Limitado)
- Categoría e inventario en la misma fila
- Rating con media estrella
- Señal de urgencia social: cuántas personas lo están viendo (número determinista por producto)
- Badge de envío gratis para productos mayores a $500.000 COP
- Corazón para guardar en favoritos
- Precio en formato COP con el descuento tachado si aplica"

---

### 4.2 Sistema de filtros

**Lo que puedes decir:**

"El sistema de filtros es uno de los módulos más complejos del proyecto.

Tienen búsqueda con debounce de 300ms — el fetch no sale hasta que el usuario
deja de escribir — filtro por categoría multi-select, slider de precio dual de 0 a
$4.000.000 COP, filtro por disponibilidad y cinco opciones de ordenamiento.

Lo más importante: *todos los filtros viven en la URL*. Si copio esta URL y la abro
en otra pestaña, los filtros se restauran exactamente. Esto lo hace el hook
`useUrlFiltersSync`, que funciona de forma bidireccional: URL → store al montar,
store → URL en cada cambio."

> *Aplicar un filtro, copiar la URL, abrirla en nueva pestaña*

"Y en mobile..."

> *Reducir el viewport o abrir DevTools en modo móvil*

"...el sidebar de filtros desaparece y aparece el botón 'Filtros' con el contador
de filtros activos. Al tocarlo se abre un drawer deslizante desde la izquierda,
con backdrop, scroll lock y cierre por Escape — exactamente como el drawer del carrito."

---

### 4.3 Vista rápida (Quick View)

**Lo que puedes decir:**

"Sin salir del catálogo, al hacer hover sobre cualquier tarjeta aparece el botón
'Vista rápida'. Al clickearlo se abre un modal animado con Framer Motion —
escala + fade — que muestra la información clave del producto: imagen, precio,
rating, stock, descripción corta y el botón de añadir al carrito.

Esto es un patrón habitual en ecommerce premium — Zara, Zalando — que reduce la
fricción de navegación."

> *Abrir el Quick View de un producto*

---

### 4.4 Detalle del producto

**Lo que puedes decir:**

"Al clickear la tarjeta navega al detalle. Vean el breadcrumb de navegación — semántico,
con `<nav>` y `<ol>` — y la galería de imágenes con thumbnails como `role='tablist'`.

Cada thumbnail es un `role='tab'` con `aria-selected`. Al cambiar de imagen hay una
animación `fade-in` suave usando el key del src como disparador del remount.

El selector de variantes diferencia entre color (swatches con el color real), talla
y almacenamiento (pills de texto). Las opciones agotadas muestran una línea diagonal
SVG encima del swatch y están marcadas como `disabled` con su aria-label apropiado."

> *Seleccionar variantes, mostrar el estado agotado*

"Al bajar aparecen los productos relacionados y, si ya visitaron otro producto antes,
también aparece la sección 'Vistos recientemente' que persiste en localStorage."

---

### 4.5 Carrito de compras

**Lo que puedes decir:**

"Al añadir un producto aparece un toast de feedback que dice el nombre del producto
y desaparece en 2.5 segundos. El carrito se abre automáticamente.

El drawer del carrito usa CSS `translate-x-full / translate-x-0` en lugar de
`display: none` para preservar las transiciones y mantener el árbol de accesibilidad
— `role='dialog' aria-modal='true'`.

La barra de progreso hacia envío gratis calcula el porcentaje en tiempo real.
Los botones + y − tienen límite de stock — no puedes poner más unidades de las
disponibles — y el botón menos se deshabilita en cantidad 1.

Todo el carrito persiste en `localStorage` bajo la clave `nova-store-cart`.
Si cierro y abro el navegador, el carrito sigue ahí."

> *Agregar varios productos, modificar cantidades, mostrar la barra de progreso*

---

### 4.6 Favoritos (Wishlist)

**Lo que puedes decir:**

"El corazón en cada tarjeta guarda el producto en favoritos. El contador aparece en
el header con un badge rojo. La página `/favorites` muestra todos los productos guardados
con la opción de limpiar la lista.

Si la lista está vacía hay un empty state con ilustración SVG y un call to action
para volver al catálogo. Todo persiste en `localStorage` con Zustand persist."

> *Guardar 2-3 productos, ir a /favorites, mostrar el empty state limpiando*

---

### 4.7 Dark mode

**Lo que puedes decir:**

"El dark mode no tiene flash. Lo que suele pasar en SPAs es que React monta el componente
en modo claro y después aplica el tema oscuro — el usuario ve un parpadeo.

Lo resolví con una IIFE síncrona en `main.tsx` que corre *antes* de que React monte,
lee el `localStorage` o el `prefers-color-scheme` del sistema y aplica la clase `dark`
en el `<html>` antes del primer paint."

> *Activar/desactivar dark mode, mostrar que no hay flash*

---

### 4.8 WhatsApp flotante

**Lo que puedes decir:**

"El botón de WhatsApp aparece en la esquina inferior derecha con una animación spring
de entrada que arranca 1.5 segundos después de cargar la página. Al hacer hover aparece
el tooltip 'Necesitas ayuda?' y al clickear abre WhatsApp con el mensaje predefinido
ya escrito. El pulse ring da sensación de que está activo."

---

## 5. CÓDIGO CLAVE

> *Abrir el editor, mostrar archivos concretos*

---

### 5.1 El bug de la carga inicial — useProducts.ts

**Lo que puedes decir:**

"Este fue el bug más interesante. Muestro el commit donde está el fix."

> *Abrir `frontend/src/hooks/useProducts.ts`*

"El problema era el `prevKeyRef`. En React StrictMode el componente monta dos veces.
La primera ejecución del efecto guardaba el `fetchKey` en el ref. La segunda lo
encontraba idéntico y retornaba sin hacer el fetch. El catálogo quedaba con skeletons
infinitos hasta que el usuario tocaba un filtro — que cambiaba el fetchKey.

La solución: eliminar el ref completamente. El array de dependencias del `useEffect`
ya previene re-ejecuciones cuando el fetchKey no cambia. El flag `cancelled` maneja
las requests concurrentes. Más simple y más correcto."

---

### 5.2 La cadena memo + useCallback — ProductCard.tsx

**Lo que puedes decir:**

"El catálogo puede renderizar hasta 12 tarjetas. Sin optimización, cada vez que cambia
el estado del carrito — por ejemplo el badge del contador — las 12 tarjetas se
re-renderizan aunque sus props no hayan cambiado.

La cadena es: `useCallback(addToCart)` en el hook → `useCallback(handleAddToCart)` en
CatalogPage → `React.memo(ProductCard)`. Las acciones de Zustand son estables entre
renders, así que la referencia de `addToCart` no cambia, lo que hace que la prop
`onAddToCart` tampoco cambie, y memo puede hacer bailout del re-render."

---

### 5.3 Store de Zustand con persistencia — wishlistStore.ts

**Lo que puedes decir:**

"Los stores son muy simples con Zustand. Este es el de favoritos: menos de 20 líneas,
con el middleware `persist` que serializa a localStorage automáticamente. No hay
reducers, no hay actions, no hay dispatches. Solo el estado y las funciones que lo
modifican."

> *Mostrar `frontend/src/store/wishlistStore.ts`*

---

## 6. TESTING

> *Abrir la terminal*

```bash
# Tests unitarios e integración (75 tests, 7 archivos)
cd frontend && npm test -- --run

# Tests E2E (25 tests, Chromium + Mobile Chrome)
npx playwright test --reporter=list
```

**Lo que puedes decir:**

"Hay tres niveles de testing:

**Unitarios:** funciones puras como `formatPrice`, `discountPercent`, `cn`.

**Integración con React Testing Library:** el enfoque es de comportamiento, no de
implementación. No pruebo si el componente tiene cierta clase CSS — pruebo que el
usuario puede clickear 'Añadir al carrito' y el carrito se actualiza.

Los mocks son mínimos. En los tests de FilterSidebar uso el `filtersStore` real
de Zustand, no un mock. Esto detecta bugs de integración que los mocks esconderían.

**E2E con Playwright:** tres archivos que cubren los flujos críticos:
catálogo con carga inicial sin interacción, filtros en mobile, carrito completo
con persistencia en localStorage y el Quick View modal."

---

## 7. DESPLIEGUE

**Lo que puedes decir:**

"El proyecto está desplegado en Vercel con dos proyectos separados:

El backend Express corre como función serverless en `@vercel/node`.
La app Express exporta el objeto `app` en lugar de llamar a `app.listen()`.
Vercel envuelve ese export como handler HTTP.

El frontend es Vite — Vercel lo detecta automáticamente. El único archivo
de configuración necesario es el `vercel.json` con el rewrite para que React Router
funcione en URLs directas.

Los dos proyectos se despliegan automáticamente en cada push a GitHub."

> *Abrir https://nova-store-lake-iota.vercel.app/api/health en el navegador*

"El CORS está configurado para aceptar automáticamente cualquier dominio `.vercel.app`,
así que cuando desplieguen el frontend con cualquier URL de Vercel funciona sin tocar el código."

---

## 8. CIERRE

**Lo que puedes decir:**

"Para cerrar: si tuviera más tiempo las tres cosas que haría en ese orden son:

**Primero**, una barra de búsqueda global en el header al estilo Amazon o MercadoLibre —
actualmente la búsqueda está dentro del sidebar de filtros, que en mobile requiere
abrir el drawer. Una barra centrada en el header es más descubrible.

**Segundo**, infinite scroll en el catálogo reemplazando la paginación actual, usando
`IntersectionObserver`.

**Tercero**, un Lighthouse report con optimizaciones hasta 90+ en las cuatro métricas,
especialmente LCP con `<link rel='preload'>` para las primeras imágenes del catálogo."

---

## PREGUNTAS FRECUENTES — RESPUESTAS PREPARADAS

---

**¿Por qué Zustand y no Redux?**

"Redux es una gran herramienta pero tiene mucho boilerplate para el scope de este proyecto.
Zustand tiene ~1 kB gzip, cero providers, y la API de selectores evita re-renders
innecesarios de forma natural. Para el carrito, filtros y UI state de esta app, Zustand
es suficiente y más mantenible."

---

**¿Por qué Vite y no Next.js?**

"La prueba no requiere SSR ni SEO crítico. Una SPA pura es más sencilla de dockerizar —
solo un build estático — y mantiene el foco en las habilidades de frontend puro que
evalúa la prueba. Si el producto necesitara indexación fuerte por Google o SSR para
performance, Next.js sería la elección."

---

**¿Por qué las imágenes no son de productos reales?**

"Son de loremflickr.com con keywords específicos por producto — `laptop,computer`,
`yoga,mat`, `leather,wallet` — con un parámetro `lock` para que la URL sea determinista.
Devuelve fotos reales de Flickr filtradas por contenido. En producción real usaría un
CDN propio con fotos de producto con fondo blanco y múltiples ángulos."

---

**¿Cómo funciona el dark mode sin flash?**

"Una IIFE síncrona en `main.tsx` que corre antes de que React monte lee el localStorage
o el `prefers-color-scheme` del sistema y aplica la clase `dark` en el `<html>` antes
del primer paint. Sin esto, React monta en modo claro y después aplica el tema —
el usuario ve un parpadeo de 50-100ms que en dark mode es muy notorio."

---

**¿Qué es el `useUrlFiltersSync`?**

"Es un hook que sincroniza el store de filtros con la URL de forma bidireccional.
Al montar, lee los query params y los hidrata en el store (con un flag `initializedRef`
para que solo ocurra una vez). Después observa el store y actualiza la URL con
`replace: true` — no agrega entradas al historial — cuando cambia cualquier filtro.
El resultado: los filtros son shareables y sobreviven un refresh."

---

**¿Por qué dos proyectos en Vercel y no un monorepo?**

"Vercel no gestiona bien monorepos con servicios de naturaleza diferente — estático +
serverless. Con dos proyectos separados cada uno tiene su propio build, sus propias
variables de entorno y sus propios logs. La única desventaja es gestionar dos URLs,
que se resuelve con el CORS dinámico del backend."

---

**¿El bug de carga inicial existía desde el principio?**

"Sí. En modo desarrollo con React StrictMode el bug no era obvio porque los tests
mockeaban `useProducts`. El bug se manifestó al probar la app en el navegador.
El diagnóstico tomó tiempo porque el síntoma — 'funciona al filtrar pero no al entrar'
— no apuntaba obvio a StrictMode. Una vez identificado, el fix fue eliminar 4 líneas."

---

*Fin del guion*
