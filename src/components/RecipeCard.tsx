import Image from "next/image";
import Link from "next/link";
import type { RecipeSummary } from "@/lib/types";
import { areaLabel, categoryLabel } from "@/lib/i18n";
import { FavoriteButton } from "./FavoriteButton";

/**
 * Server Component que incrusta un Client Component (FavoriteButton).
 * Solo el botón se hidrata en el navegador; el resto es HTML estático.
 */
export function RecipeCard({ recipe, priority = false }: { recipe: RecipeSummary; priority?: boolean }) {
  const area = areaLabel(recipe.area);

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-0.5 hover:shadow-lg">
      <Link href={`/recetas/${recipe.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-paper-deep">
          <Image
            src={recipe.thumbnail}
            alt={recipe.name}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
        <div className="space-y-2 p-4">
          {(recipe.category || area) && (
            <p className="text-xs font-semibold uppercase tracking-wider text-olive">
              {[recipe.category && categoryLabel(recipe.category), area].filter(Boolean).join(" · ")}
            </p>
          )}
          <h3 className="font-display text-lg leading-snug font-semibold text-ink group-hover:text-terracotta">
            {recipe.name}
          </h3>
        </div>
      </Link>
      <div className="absolute top-3 right-3">
        <FavoriteButton recipe={recipe} />
      </div>
    </article>
  );
}

export function RecipeGrid({ recipes }: { recipes: RecipeSummary[] }) {
  return (
    <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {recipes.map((recipe, index) => (
        <li key={recipe.id}>
          <RecipeCard recipe={recipe} priority={index < 4} />
        </li>
      ))}
    </ul>
  );
}
