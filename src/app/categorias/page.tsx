import type { Metadata } from "next";
import { getCategories } from "@/lib/mealdb";
import { CategoryCard } from "@/components/CategoryCard";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Categorías",
  description: "Todas las categorías de recetas disponibles.",
};

/** Server Component: los datos vienen cacheados de getCategories() */
export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <>
      <PageHeader
        eyebrow="Explorar"
        title="Categorías"
        description="Elige un tipo de platillo y descubre todas sus recetas."
      />
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <li key={category.id}>
            <CategoryCard category={category} />
          </li>
        ))}
      </ul>
    </>
  );
}
