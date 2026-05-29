# Nova Store — Estado del Proyecto

> Última actualización: 2026-05-29 · **Proyecto completo y desplegado en producción**

---

## URLs en producción

| Servicio | URL |
|---|---|
| **Backend API** | https://nova-store-lake-iota.vercel.app |
| **Frontend** | *(por configurar en Vercel — ver paso a paso en README)* |
| **Repositorio** | https://github.com/Rolo0317/nova_store |

---

## Estado de fases

| Fase | Nombre | Estado | Commit |
|---|---|---|---|
| 0 | Setup e infraestructura | ✅ | `a1a0997` |
| 1 | Datos mock y API | ✅ | `0320090` |
| 2 | Design system base | ✅ | `a20c3ce` |
| 3 | Catálogo de productos | ✅ | `5834971` |
| 4 | Sistema de filtros | ✅ | `7ed64fc` |
| 5 | Vista detalle del producto | ✅ | `89eda2d` |
| 6 | Carrito de compras | ✅ | `447621e` |
| 7 | Responsive + Accesibilidad | ✅ | `39af947` |
| 8 | Performance | ✅ | `299905b` |
| 9 | Dark mode + PWA | ✅ | `2761d77` |
| 10 | Documentación final | ✅ | `5c614a7` |
| — | Bug fix carga inicial + rediseño visual | ✅ | `220dffc` |
| — | Nuevo logo shield + imágenes por categoría | ✅ | `c6a2f02` |
| — | Despliegue backend en Vercel | ✅ | `53b352c` |
| — | Despliegue frontend en Vercel | ✅ | `fa56341` |

**Tests:** 75/75 pasando · **Build:** limpio · **Bundle inicial:** ~73 kB gzip

---

## Cómo levantar el proyecto

### Docker (recomendado)
```bash
docker-compose up
# Frontend: http://localhost:5173
# Backend:  http://localhost:3001
```

### Local sin Docker
```bash
cd backend  && npm install && npm run dev   # :3001
cd frontend && npm install && npm run dev   # :5173
```

### Comandos útiles
```bash
# Tests (desde /frontend)
npm test -- --run

# Build de producción
npm run build

# Type check
npm run type-check
```

---

## Checklist de entrega

- [x] Funcionalidades obligatorias (catálogo, filtros, detalle, carrito, responsive)
- [x] Git history con commits frecuentes y descriptivos en español
- [x] Docker Compose funcional (`docker-compose up`)
- [x] README.md, decisiones.md, ia.md, FRONTEND.md
- [x] 75/75 tests pasando
- [x] Build sin errores TypeScript
- [x] Sin console.log en producción
- [x] Sin `any` en TypeScript (strict mode)
- [x] Dark mode sin flash inicial
- [x] PWA manifest + meta tags
- [x] Backend desplegado en Vercel (serverless)
- [x] Frontend listo para Vercel (vercel.json + .env.production)
- [x] Imágenes de productos relevantes (loremflickr por keyword)
- [x] Logo shield de Nova Store en header y favicon
- [x] Iconos SVG en filtro de categorías (sin emojis)
- [x] Badge "Envío gratis" en productos elegibles

---

## Historial de commits relevantes

```
0592dfb  Apunto el frontend al backend desplegado en Vercel
981d070  Corrijo el despliegue del backend en Vercel
fa56341  Configuro el frontend para Vercel
53b352c  Preparo el backend para Vercel
c6a2f02  Nuevo logo shield, imágenes por keyword, sin emojis
220dffc  Corrijo bug de carga inicial y mejoro el diseño visual
5c614a7  README, decisiones, ia — documentación completa
2761d77  Dark mode sin flash + PWA manifest
299905b  Optimizaciones de bundle y carga de imágenes
39af947  Layout responsive y accesibilidad
447621e  Carrito de compras completo
89eda2d  Vista detalle del producto
7ed64fc  Sistema de filtros con URL sync
5834971  Catálogo de productos
a20c3ce  Design system base
0320090  Hooks y API del frontend
a1a0997  Setup inicial del proyecto
```
