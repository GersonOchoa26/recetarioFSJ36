import { getCategories } from "@/lib/mealdb";
import { categoryLabel } from "@/lib/i18n";
import { fail, ok } from "@/lib/api-response";

/**
 * GET /api/categorias
 * Lista de categorías con su nombre traducido.
 */
export async function GET() {
  try {
    const categories = await getCategories();
    return ok(categories.map((c) => ({ ...c, label: categoryLabel(c.name) })));
  } catch (error) {
    console.error("[api/categorias]", error);
    return fail("No pudimos cargar las categorías.", 502);
  }
}
