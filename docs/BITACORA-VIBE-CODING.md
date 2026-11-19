# Bitácora de Vibe Coding — Sabores del Mundo

Registro del proceso de desarrollo con IA como copiloto. Cada fase incluye el prompt utilizado, qué se validó de la respuesta y qué se tuvo que corregir. Los commits del repositorio siguen este mismo orden (`git log --oneline`).

> **Herramienta de IA:** Claude (Anthropic) como copiloto conversacional.
> **Regla de trabajo:** la IA propone, yo valido. Ningún código se aceptó sin pasar por TypeScript (`tsc`), ESLint y la build de producción (`next build`).

---

## Fase 1 — Concepción del proyecto

**Problema:** "¿Qué cocino hoy?". Mucha gente busca ideas rápidas sin crear cuentas ni ver anuncios.

**Público:** estudiantes y personas que cocinan en casa, sobre todo desde el celular.

**Decisiones antes de escribir código**

| Decisión | Elección | Motivo |
|---|---|---|
| API externa | TheMealDB | Gratuita, sin registro, con imágenes, ingredientes y video |
| Persistencia de favoritos | `localStorage` | No requiere base de datos ni autenticación; suficiente para el alcance |
| Idioma | UI en español | La API está en inglés: se traducen categorías y regiones con un diccionario |
| Rutas | 7 páginas + 3 Route Handlers | Supera el mínimo de 4 y cubre todos los requisitos |

**Prompt 1 — Planificación**

```text
Actúa como desarrollador senior de Next.js. Voy a construir un recetario con Next.js 16
(App Router), TypeScript y Tailwind, consumiendo TheMealDB. Requisitos obligatorios:
mínimo 4 rutas, Route Handlers propios, mezcla de Server y Client Components,
useState/useEffect, responsive, loading.tsx y error.tsx, claves en .env.local.
Propón: (1) el mapa de rutas, (2) qué componentes serán Server y cuáles Client y por qué,
(3) los endpoints internos /api, (4) un orden de construcción en pasos pequeños que pueda
commitear por separado. No escribas código todavía.
```

**Validación:** revisé que cada requisito del caso de estudio tuviera al menos una pieza que lo cubriera (tabla en el README).

---

## Fase 2 — Proyecto base y configuración

**Prompt 2**

```text
Genera el comando de create-next-app para Next.js 16 con TypeScript, Tailwind, ESLint,
App Router y carpeta src. Luego configura next.config.ts para permitir imágenes de
www.themealdb.com y crea un .env.example con MEALDB_BASE_URL, MEALDB_API_KEY y
NEXT_PUBLIC_APP_NAME, explicando cuáles se exponen al navegador.
```

**Hallazgo importante:** la plantilla de Next 16 trae `cacheComponents: true` y un archivo `AGENTS.md` que advierte que las APIs cambiaron respecto a versiones anteriores. Antes de seguir pidiendo código, leí la documentación incluida en `node_modules/next/dist/docs/` (caching, route handlers, error handling).

- En Next 16 `error.tsx` recibe **`retry()`** (antes era `reset()`).
- Con Cache Components, los datos sin caché y los `params` dinámicos deben ir dentro de `<Suspense>` o cubiertos por `loading.tsx`.
- `use cache` + `cacheLife()` reemplaza a `fetch(..., { next: { revalidate } })`.

**❌ Error 1 — La build fallaba con las fuentes de Google**

```
Error: next/font: error: Failed to fetch Geist Mono from Google Fonts.
```

`next/font/google` descarga las fuentes durante la build; en un entorno sin acceso a Google Fonts la build se rompe.
**Corrección:** se reemplazó por fuentes autoalojadas con `@fontsource-variable/fraunces` y `@fontsource-variable/dm-sans`. La build ya no depende de un servicio externo.

📌 Commit: `chore: configurar fuentes locales, imágenes remotas y variables de entorno`

---

## Fase 3 — Capa de datos y Route Handlers

**Prompt 3**

```text
Crea src/lib/mealdb.ts para Next.js 16 con Cache Components:
- import "server-only" para que la clave nunca llegue al cliente
- lee MEALDB_BASE_URL y MEALDB_API_KEY de process.env
- funciones getCategories, getRecipesByCategory, getRecipeById, searchRecipes, getRandomRecipe
- usa "use cache" con cacheLife adecuado a cada caso; la aleatoria NO debe cachearse
- normaliza strIngredient1..20 / strMeasure1..20 a un arreglo { name, measure }
- timeout de 8 s y una clase MealDbError con mensajes claros
Después crea los Route Handlers GET /api/recetas?q=, /api/recetas/aleatoria y /api/categorias
que respondan siempre { ok: true, data } o { ok: false, error } y validen la entrada.
```

**Validación realizada**

- Revisé los tipos de la respuesta cruda de TheMealDB (`meals: null` cuando no hay resultados).
- Comprobé que `getRecipeById` rechaza IDs no numéricos antes de llamar a la API.
- Probé con `curl`: `?q=a` → `400`, `?q=chicken` → `200` con datos.

📌 Commit: `feat: capa de datos de TheMealDB y Route Handlers`

---

## Fase 4 — Layout, navegación y favoritos

**Prompt 4**

```text
Crea un layout con estética de "cuaderno de cocina" (papel crema, acento terracota,
títulos en Fraunces). Necesito:
- Navbar Client Component con menú hamburguesa en móvil (useState) y enlace activo
- FavoritesProvider con Context: useState para la lista y useEffect para leer/escribir
  localStorage, sincronizado entre pestañas con el evento "storage"
- RecipeCard como Server Component que incrusta un FavoriteButton Client Component
Cuida la accesibilidad: aria-expanded, aria-pressed, aria-current y foco visible.
```

**Validación:** el botón de favorito está dentro de un `<Link>`; agregué `preventDefault()` y `stopPropagation()` para que al pulsar el corazón no se navegue a la receta.

📌 Commit: `feat: layout, navegación responsive y estado global de favoritos`

---

## Fase 5 — Portada y categorías

**Prompt 5**

```text
Crea la portada (Server Component) con un hero estático, las 6 primeras categorías
dentro de <Suspense> con esqueleto, y un Client Component RandomRecipe que al montar
pida /api/recetas/aleatoria con useEffect + AbortController y tenga un botón
"Sorpréndeme". Crea también /categorias y /categorias/[nombre] con loading.tsx y notFound().
```

**❌ Error 2 — `usePathname()` rompía el prerender**

```
Error: Route "/categorias/[nombre]": Next.js encountered URL data `usePathname()`
in a Client Component outside of `<Suspense>`.
```

Con Cache Components la ruta actual de una página dinámica solo se conoce en tiempo de ejecución, y el Navbar está en el layout raíz.
**Corrección:** se separó la lista de enlaces en `ActiveNavLinks` y se envolvió en `<Suspense>` con un *fallback* que muestra los mismos enlaces sin resaltar el activo. La página sigue prerenderizándose.

**❌ Error 3 — Regla de ESLint `react-hooks/set-state-in-effect`**

```
Error: Calling setState synchronously within an effect can trigger cascading renders
```

La IA había generado una función `fetchRandom` que se llamaba dentro de `useEffect` y hacía `setState`.
**Corrección:** la petición se extrajo a una función pura `requestRandomRecipe()` que solo devuelve datos; los `setState` ocurren dentro de `.then()` / `.catch()`, es decir, en respuesta al sistema externo y no de forma síncrona en el efecto.

**⚠️ Ajuste 4 — Ruido en la build por la ruta aleatoria**

Durante `next build` aparecía un error en consola porque Next intentaba prerenderizar `/api/recetas/aleatoria`.
**Corrección:** `await connection()` al inicio del handler la marca explícitamente como dinámica.

📌 Commit: `feat: portada con receta aleatoria y páginas de categorías`

---

## Fase 6 — Detalle de receta y manejo de errores

**Prompt 6**

```text
Crea /recetas/[id] como Server Component con generateMetadata (título y og:image).
Muestra imagen, etiquetas, ingredientes y pasos numerados. Los ingredientes deben ser
un Client Component con checkboxes (useState) para ir marcando mientras cocinas.
Agrega loading.tsx con esqueleto, not-found.tsx y error.tsx usando la API de Next 16
(prop retry). Crea también app/error.tsx, app/global-error.tsx y app/not-found.tsx.
```

**❌ Error 5 — URL de fuente mal formada**

Al revisar el código generado vi `new URL(recipe.source).hostname` directamente en el JSX. Algunas recetas de TheMealDB tienen URLs inválidas, y `new URL()` lanza una excepción que tumbaría la página completa.
**Corrección:** función `hostnameOf()` con `try/catch`.

📌 Commit: `feat: detalle de receta con loading, error y not-found`

---

## Fase 7 — Buscador y favoritos

**Prompt 7**

```text
Crea un buscador en tiempo real (Client Component):
- useState para el texto y useEffect con setTimeout de 400 ms como debounce
- otro useEffect que llame a /api/recetas?q= y cancele la petición anterior con AbortController
- estados: sin búsqueda, cargando (esqueleto), error con botón Reintentar, sin resultados y resultados
- chips de sugerencias
Sin hacer setState síncrono dentro de los efectos (deriva el estado de carga).
Después crea /favoritos con filtro local, estado vacío y un "borrar todos" con
confirmación en línea (no uses window.confirm).
```

**Validación:** el estado `loading` no se guarda en una variable: se deriva comparando la búsqueda actual con la última respuesta recibida. Así se evitan estados inconsistentes cuando el usuario escribe rápido.

📌 Commit: `feat: buscador en tiempo real, favoritos y página Acerca`

---

## Fase 8 — Validación final y correcciones

Como la API real no estaba disponible desde el entorno de desarrollo, levanté un **servidor simulado** de TheMealDB (mismas rutas y forma de respuesta) y apunté `MEALDB_BASE_URL` hacia él. Con eso verifiqué:

| Prueba | Resultado |
|---|---|
| `npm run build` | ✅ 13 rutas; `/`, `/categorias`, `/buscar`, `/favoritos`, `/acerca` estáticas; detalle y categoría con *Partial Prerender* |
| `npm run lint` y `tsc --noEmit` | ✅ sin errores |
| Todas las rutas con `curl` | ✅ 200, y 404 en rutas inexistentes |
| Capturas en escritorio (1366 px) y móvil (390 px) | ✅ sin errores en consola, menú móvil funcional |
| Favoritos: guardar, contador en la navbar, persistencia al recargar | ✅ |
| API caída (simulación devolviendo 500) | ✅ se muestra `error.tsx` con **Reintentar**; los Route Handlers responden JSON con mensaje en español |

**❌ Error 6 — Código HTTP incorrecto**

Con la API caída, `/api/recetas` respondía `500` en lugar de `502`. Causa: el error sale de una función con `"use cache"` y Next lo **serializa**, por lo que `error instanceof MealDbError` era `false`.
**Corrección:** cualquier fallo al consultar el servicio externo responde `502 Bad Gateway`, con un comentario explicando el porqué.

**❌ Error 7 — Doble contorno en el buscador**

El estilo global `:focus-visible` se sumaba al borde del input. Se reemplazó por un anillo (`focus:ring`) propio del campo.

📌 Commit: `fix: estado HTTP 502 en búsqueda y foco del buscador`

---

## Optimización aplicada

- **Caché por tipo de dato** con `use cache` + `cacheLife`: categorías (días), recetas (horas), búsquedas (minutos), aleatoria (sin caché).
- **Partial Prerendering:** el HTML estático (navbar, encabezados, esqueletos) se envía al instante y los datos llegan por *streaming*.
- **`next/image`** con `sizes` adecuados y `priority` solo en las imágenes visibles al cargar.
- **Menos JavaScript en el cliente:** solo son Client Components las piezas interactivas.
- **Accesibilidad:** HTML semántico, `aria-live` en resultados, `role="alert"` en errores, foco visible y `prefers-reduced-motion`.
- **Seguridad:** la clave de API solo existe en el servidor (`server-only`); `.env.local` fuera del repositorio.

## Lecciones aprendidas

1. **La IA conoce versiones anteriores del framework.** Next 16 cambió APIs (`retry`, Cache Components). Leer la documentación oficial antes de aceptar código ahorró errores.
2. **La build de producción es el mejor revisor.** Tres de los siete errores solo aparecieron con `next build`, no en desarrollo.
3. **Los prompts con restricciones explícitas dan mejor código.** Pedir "sin setState síncrono en efectos" o "no uses window.confirm" evitó rehacer componentes.
4. **Revisar el código línea por línea sigue siendo necesario.** El fallo de `new URL()` no lo detectaba ninguna herramienta; se encontró leyendo.

## Despliegue

- [ ] Repositorio subido a GitHub
- [ ] Proyecto importado en Vercel
- [ ] Variables de entorno configuradas en Vercel
- [ ] URL pública agregada al README
- [ ] Prueba final en celular real

## Capturas (entorno de prueba)

Las imágenes de las recetas aparecen como bloques de color porque en el entorno de prueba se usó la API simulada; en producción se ven las fotos reales de TheMealDB.

| Escritorio — inicio | Escritorio — receta |
|---|---|
| ![Inicio](capturas/escritorio-inicio.png) | ![Receta](capturas/escritorio-receta.png) |

| Móvil (inicio, búsqueda, favoritos, menú) | Error UI |
|---|---|
| ![Móvil](capturas/movil.png) | ![Error](capturas/error-ui.png) |
