# 🍲 Sabores del Mundo

Recetario web hecho con **Next.js 16 (App Router)**, **TypeScript** y **Tailwind CSS 4**, construido con la metodología de **Vibe Coding** (IA como copiloto de desarrollo).

Permite explorar recetas de todo el mundo por categoría, buscarlas por nombre en tiempo real, ver ingredientes y pasos, pedir una receta al azar y guardar favoritas en el navegador.

- 🌐 **Demo:** `https://TU-PROYECTO.vercel.app` ← reemplazar después del despliegue
- 📓 **Bitácora del proceso de Vibe Coding:** [`docs/BITACORA-VIBE-CODING.md`](docs/BITACORA-VIBE-CODING.md)

---

## ✅ Cumplimiento de requisitos

| Requisito | Cómo se cumple |
|---|---|
| Next.js 16+ con App Router | `next@16.4.6`, carpeta `src/app`, Cache Components activado |
| TypeScript | Todo el proyecto en `.ts/.tsx`, tipos de la API en `src/lib/types.ts` |
| Tailwind CSS | Tailwind 4 con tokens propios en `src/app/globals.css` |
| Mínimo 4 rutas | 7 páginas: `/`, `/categorias`, `/categorias/[nombre]`, `/recetas/[id]`, `/buscar`, `/favoritos`, `/acerca` |
| Consumo de API con Route Handlers | `GET /api/recetas?q=`, `GET /api/recetas/aleatoria`, `GET /api/categorias` (envuelven TheMealDB) |
| Server + Client Components | Ver tabla de arquitectura abajo |
| `useState` y `useEffect` | Buscador (debounce + fetch), receta aleatoria, favoritos con `localStorage`, menú móvil, checklist |
| Responsive | Mobile-first: menú hamburguesa, grillas de 1 → 2 → 4 columnas |
| Loading UI | `loading.tsx` en categorías y recetas, `<Suspense>` con esqueletos, estados de carga en Client Components |
| Error UI | `app/error.tsx`, `app/recetas/[id]/error.tsx` (con `retry()`), `global-error.tsx`, `not-found.tsx` |
| Variables de entorno | `.env.local` (ignorado por git) + `.env.example` documentado |
| Despliegue | Vercel (ver instrucciones) |

## 🧱 Arquitectura

```
src/
├── app/
│   ├── api/
│   │   ├── categorias/route.ts        GET  lista de categorías
│   │   └── recetas/
│   │       ├── route.ts               GET  búsqueda ?q=
│   │       └── aleatoria/route.ts     GET  receta al azar
│   ├── categorias/
│   │   ├── page.tsx  loading.tsx
│   │   └── [nombre]/page.tsx  loading.tsx
│   ├── recetas/[id]/page.tsx  loading.tsx  error.tsx  not-found.tsx
│   ├── buscar/page.tsx
│   ├── favoritos/page.tsx
│   ├── acerca/page.tsx
│   ├── layout.tsx  page.tsx  error.tsx  global-error.tsx  not-found.tsx
├── components/        UI reutilizable (Server y Client)
└── lib/
    ├── mealdb.ts      cliente server-only de TheMealDB (use cache + cacheLife)
    ├── i18n.ts        traducción de categorías y regiones
    ├── api-response.ts
    └── types.ts
```

| Server Components (sin JS en el cliente) | Client Components (`"use client"`) |
|---|---|
| Portada, `/categorias`, `/categorias/[nombre]`, `/recetas/[id]`, `/acerca`, `RecipeCard`, `CategoryCard`, `Footer` | `Navbar`, `FavoritesProvider`, `FavoriteButton`, `RandomRecipe`, `SearchClient`, `FavoritesList`, `IngredientChecklist`, `error.tsx` |

**Flujo de datos**

- Las páginas de servidor llaman directamente a `src/lib/mealdb.ts`; la clave de API nunca llega al navegador (`import "server-only"`).
- Los Client Components llaman a **nuestros** Route Handlers (`/api/...`), que a su vez consultan TheMealDB y devuelven siempre `{ ok: true, data }` o `{ ok: false, error }`.
- Caché: categorías por días, recetas por horas, búsquedas por minutos; la receta aleatoria nunca se cachea.

## 🚀 Ejecutar en local

Requisitos: Node.js 20.9 o superior.

```bash
git clone https://github.com/TU-USUARIO/sabores-del-mundo.git
cd sabores-del-mundo
npm install
cp .env.example .env.local     # en Windows: copy .env.example .env.local
npm run dev                    # http://localhost:3000
```

Scripts:

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción (valida tipos y prerenderiza) |
| `npm start` | Sirve la build de producción |
| `npm run lint` | ESLint con las reglas de Next.js y React Hooks |

## 🔐 Variables de entorno

| Variable | Ejemplo | Uso |
|---|---|---|
| `MEALDB_BASE_URL` | `https://www.themealdb.com/api/json/v1` | URL base de la API (solo servidor) |
| `MEALDB_API_KEY` | `1` | Clave de TheMealDB; `1` es la clave pública de pruebas (solo servidor) |
| `NEXT_PUBLIC_APP_NAME` | `Sabores del Mundo` | Nombre visible; el prefijo `NEXT_PUBLIC_` lo expone al navegador |

`.env.local` está en `.gitignore`; en Vercel las mismas variables se cargan desde **Settings → Environment Variables**.

## ☁️ Despliegue en Vercel

1. Crea un repositorio vacío en GitHub (sin README) y sube el proyecto:
   ```bash
   git remote add origin https://github.com/TU-USUARIO/sabores-del-mundo.git
   git branch -M main
   git push -u origin main
   ```
2. En [vercel.com/new](https://vercel.com/new) importa el repositorio. Vercel detecta Next.js automáticamente.
3. En **Environment Variables** agrega `MEALDB_BASE_URL`, `MEALDB_API_KEY` y `NEXT_PUBLIC_APP_NAME` con los valores de `.env.example`.
4. Pulsa **Deploy**. Cada `git push` a `main` vuelve a desplegar.
5. Copia la URL pública en la parte superior de este README.

## 🧪 Cómo probar los estados de carga y error

- **Loading:** en Chrome DevTools → Network → "Slow 4G" y navega a una categoría o receta.
- **Not found:** visita `/recetas/123` o `/categorias/NoExiste`.
- **Error UI:** en `.env.local` cambia `MEALDB_BASE_URL` por una URL inválida (p. ej. `https://example.invalid`), reinicia `npm run dev` y abre una receta: aparece la pantalla de error con el botón **Reintentar**.
- **Validación de la API:** `GET /api/recetas?q=a` responde `400` con un mensaje en español.

## 📄 Créditos

Datos e imágenes de recetas: [TheMealDB](https://www.themealdb.com) (API gratuita). Fuentes: Fraunces y DM Sans, autoalojadas con Fontsource.
