import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRecipesByCategory } from "@/lib/mealdb";
import { categoryBlurb, categoryLabel } from "@/lib/i18n";
import { PageHeader } from "@/components/PageHeader";
import { RecipeGrid } from "@/components/RecipeCard";

export async function generateMetadata(props: PageProps<"/categorias/[nombre]">): Promise<Metadata> {
  const { nombre } = await props.params;
  const name = decodeURIComponent(nombre);
  return { title: `Recetas de ${categoryLabel(name)}`, description: categoryBlurb(name) };
}

/** Server Component con ruta dinámica. Mientras carga se muestra loading.tsx */
export default async function CategoryPage(props: PageProps<"/categorias/[nombre]">) {
  const { nombre } = await props.params;
  const name = decodeURIComponent(nombre);
  const recipes = await getRecipesByCategory(name);

  if (!recipes) notFound();

  return (
    <>
      <nav aria-label="Ruta de navegación" className="mb-4 text-sm text-ink-soft">
        <Link href="/categorias" className="hover:text-terracotta">
          Categorías
        </Link>{" "}
        / <span className="text-ink">{categoryLabel(name)}</span>
      </nav>
      <PageHeader title={categoryLabel(name)} description={categoryBlurb(name)}>
        <p className="mt-4 inline-block rounded-full bg-paper-deep px-3 py-1 text-sm font-medium">
          {recipes.length} {recipes.length === 1 ? "receta" : "recetas"}
        </p>
      </PageHeader>
      <RecipeGrid recipes={recipes.map((r) => ({ ...r, category: name }))} />
    </>
  );
}
