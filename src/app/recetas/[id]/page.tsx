import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRecipeById } from "@/lib/mealdb";
import { areaLabel, categoryLabel } from "@/lib/i18n";
import { FavoriteButton } from "@/components/FavoriteButton";
import { IngredientChecklist } from "@/components/IngredientChecklist";

export async function generateMetadata(props: PageProps<"/recetas/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const recipe = await getRecipeById(id);
  if (!recipe) return { title: "Receta no encontrada" };
  return {
    title: recipe.name,
    description: `Ingredientes y preparación de ${recipe.name}.`,
    openGraph: { images: [recipe.thumbnail] },
  };
}

/**
 * Detalle de receta (Server Component).
 * Los datos se obtienen en el servidor; solo el botón de favoritos y la
 * lista de ingredientes son interactivos (Client Components).
 */
export default async function RecipePage(props: PageProps<"/recetas/[id]">) {
  const { id } = await props.params;
  const recipe = await getRecipeById(id);

  if (!recipe) notFound();

  const area = areaLabel(recipe.area);

  return (
    <article>
      <nav aria-label="Ruta de navegación" className="mb-6 text-sm text-ink-soft">
        <Link href="/categorias" className="hover:text-terracotta">
          Categorías
        </Link>
        {recipe.category && (
          <>
            {" / "}
            <Link href={`/categorias/${encodeURIComponent(recipe.category)}`} className="hover:text-terracotta">
              {categoryLabel(recipe.category)}
            </Link>
          </>
        )}
        {" / "}
        <span className="text-ink">{recipe.name}</span>
      </nav>

      <header className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-paper-deep">
          <Image
            src={recipe.thumbnail}
            alt={recipe.name}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold tracking-wider text-olive uppercase">
            {[categoryLabel(recipe.category), area && `Cocina ${area.toLowerCase()}`].filter(Boolean).join(" · ")}
          </p>
          <h1 className="font-display text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl">
            {recipe.name}
          </h1>

          {recipe.tags.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Etiquetas">
              {recipe.tags.map((tag) => (
                <li key={tag} className="rounded-full bg-paper-deep px-3 py-1 text-xs font-medium">
                  #{tag}
                </li>
              ))}
            </ul>
          )}

          <dl className="mt-6 flex gap-8">
            <div>
              <dt className="text-sm text-ink-soft">Ingredientes</dt>
              <dd className="font-display text-3xl font-semibold">{recipe.ingredients.length}</dd>
            </div>
            <div>
              <dt className="text-sm text-ink-soft">Pasos</dt>
              <dd className="font-display text-3xl font-semibold">{recipe.instructions.length}</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <FavoriteButton
              variant="full"
              recipe={{ id: recipe.id, name: recipe.name, thumbnail: recipe.thumbnail, category: recipe.category, area: recipe.area }}
            />
            {recipe.youtube && (
              <a
                href={recipe.youtube}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:bg-terracotta"
              >
                ▶ Ver video
              </a>
            )}
          </div>
        </div>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <section aria-labelledby="ingredientes" className="rounded-3xl border border-line bg-white p-6 lg:sticky lg:top-24 lg:self-start">
          <h2 id="ingredientes" className="mb-4 font-display text-2xl font-semibold">
            Ingredientes
          </h2>
          <IngredientChecklist ingredients={recipe.ingredients} />
        </section>

        <section aria-labelledby="preparacion">
          <h2 id="preparacion" className="font-display text-2xl font-semibold">
            Preparación
          </h2>
          <p className="mt-1 mb-6 text-sm text-ink-soft">Instrucciones originales de TheMealDB (en inglés).</p>
          <ol className="space-y-5">
            {recipe.instructions.map((step, index) => (
              <li key={index} className="flex gap-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-terracotta font-display font-semibold text-white">
                  {index + 1}
                </span>
                <p className="pt-1 leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
          {recipe.source && (
            <p className="mt-8 text-sm text-ink-soft">
              Fuente original:{" "}
              <a href={recipe.source} target="_blank" rel="noreferrer" className="break-all underline hover:text-terracotta">
                {hostnameOf(recipe.source)}
              </a>
            </p>
          )}
        </section>
      </div>
    </article>
  );
}

/** Algunas fuentes de TheMealDB traen URLs mal formadas: no dejamos que rompan la página */
function hostnameOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}
