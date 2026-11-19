import Link from "next/link";
import { Suspense } from "react";
import { getCategories } from "@/lib/mealdb";
import { CategoryCard } from "@/components/CategoryCard";
import { RandomRecipe } from "@/components/RandomRecipe";

/**
 * Portada (Server Component).
 * - El hero es estático.
 * - <FeaturedCategories> lee datos cacheados en el servidor.
 * - <RandomRecipe> es un Client Component que pide datos a nuestro Route Handler.
 */
export default function HomePage() {
  return (
    <div className="space-y-16 sm:space-y-20">
      <section className="grid items-end gap-8 pt-4 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="mb-4 text-sm font-semibold tracking-wider text-terracotta uppercase">Recetario abierto</p>
          <h1 className="font-display text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
            Cocina el mundo sin salir de tu <em className="text-terracotta">cocina</em>.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink-soft">
            Cientos de recetas de más de 25 países, con ingredientes, pasos y video. Explora por categoría, busca
            por nombre y guarda tus favoritas.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/categorias" className="rounded-full bg-terracotta px-6 py-3 font-semibold text-white hover:bg-terracotta-dark">
              Explorar categorías
            </Link>
            <Link href="/buscar" className="rounded-full border border-ink/20 px-6 py-3 font-semibold hover:border-ink">
              Buscar una receta
            </Link>
          </div>
        </div>
        <dl className="grid grid-cols-3 gap-4 border-t border-line pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          {[
            ["14", "categorías"],
            ["25+", "cocinas del mundo"],
            ["300+", "recetas"],
          ].map(([value, label]) => (
            <div key={label}>
              <dt className="sr-only">{label}</dt>
              <dd className="font-display text-3xl font-semibold sm:text-4xl">{value}</dd>
              <dd className="text-sm text-ink-soft">{label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <RandomRecipe />

      <section aria-labelledby="cat-title">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 id="cat-title" className="font-display text-2xl font-semibold sm:text-3xl">
            Empieza por una categoría
          </h2>
          <Link href="/categorias" className="text-sm font-semibold text-terracotta hover:underline">
            Ver todas →
          </Link>
        </div>
        <Suspense fallback={<CategoryStripSkeleton />}>
          <FeaturedCategories />
        </Suspense>
      </section>
    </div>
  );
}

async function FeaturedCategories() {
  const categories = await getCategories();
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {categories.slice(0, 6).map((category) => (
        <li key={category.id}>
          <CategoryCard category={category} compact />
        </li>
      ))}
    </ul>
  );
}

function CategoryStripSkeleton() {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Cargando categorías">
      {Array.from({ length: 6 }, (_, i) => (
        <li key={i} className="skeleton h-24 rounded-2xl sm:h-28" />
      ))}
    </ul>
  );
}
