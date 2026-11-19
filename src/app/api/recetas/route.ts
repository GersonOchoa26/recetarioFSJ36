import type { NextRequest } from "next/server";
import { searchRecipes } from "@/lib/mealdb";
import { fail, ok } from "@/lib/api-response";

/**
 * GET /api/recetas?q=texto
 * Busca recetas por nombre. Lo consume el Client Component de /buscar.
 */
export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim() ?? "";

  if (query.length < 2) {
    return fail("Escribe al menos 2 caracteres para buscar.", 400);
  }
  if (query.length > 60) {
    return fail("La búsqueda es demasiado larga (máximo 60 caracteres).", 400);
  }

  try {
    const recipes = await searchRecipes(query);
    return ok(recipes);
  } catch (error) {
    // Nota: los errores que salen de una función con "use cache" se serializan,
    // así que `instanceof MealDbError` no es fiable aquí. Cualquier fallo al
    // consultar el servicio externo se reporta como 502 (Bad Gateway).
    console.error("[api/recetas]", error);
    return fail("No pudimos consultar las recetas. Intenta de nuevo en un momento.", 502);
  }
}
