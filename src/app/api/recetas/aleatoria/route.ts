import { connection } from "next/server";
import { getRandomRecipe } from "@/lib/mealdb";
import { fail, ok } from "@/lib/api-response";

/**
 * GET /api/recetas/aleatoria
 * Devuelve una receta al azar. Lo consume el botón "Sorpréndeme" de la portada.
 */
export async function GET() {
  // Marca la ruta como dinámica de forma explícita: nunca se prerenderiza
  await connection();
  try {
    const recipe = await getRandomRecipe();
    return ok(recipe, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[api/recetas/aleatoria]", error);
    return fail("No pudimos elegir una receta al azar. Intenta de nuevo.", 502);
  }
}
