import type { NextRequest } from "next/server";
import { MealDbError, searchRecipes } from "@/lib/mealdb";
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
    console.error("[api/recetas]", error);
    const status = error instanceof MealDbError ? 502 : 500;
    return fail("No pudimos consultar las recetas. Intenta de nuevo en un momento.", status);
  }
}
