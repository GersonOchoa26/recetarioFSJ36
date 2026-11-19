import "server-only";
import { cacheLife } from "next/cache";
import type {
  Category,
  Ingredient,
  RawCategory,
  RawMeal,
  RawMealSummary,
  Recipe,
  RecipeSummary,
} from "./types";

/**
 * Capa de acceso a TheMealDB.
 *
 * - Solo se ejecuta en el servidor ("server-only"), así la clave de API
 *   nunca llega al navegador.
 * - La URL y la clave se leen de variables de entorno (.env.local).
 * - Los datos que cambian poco se cachean con "use cache" + cacheLife.
 */

export class MealDbError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
  ) {
    super(message);
    this.name = "MealDbError";
  }
}

function buildUrl(path: string): string {
  const base = (process.env.MEALDB_BASE_URL ?? "https://www.themealdb.com/api/json/v1").replace(/\/$/, "");
  const key = process.env.MEALDB_API_KEY ?? "1";
  return `${base}/${key}/${path}`;
}

async function request<T>(path: string): Promise<T> {
  let res: Response;
  try {
    res = await fetch(buildUrl(path), {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
  } catch (cause) {
    throw new MealDbError(`No se pudo conectar con TheMealDB (${path}): ${String(cause)}`);
  }

  if (!res.ok) {
    throw new MealDbError(`TheMealDB respondió ${res.status} en ${path}`, res.status);
  }

  try {
    return (await res.json()) as T;
  } catch {
    throw new MealDbError(`Respuesta no válida de TheMealDB en ${path}`);
  }
}

/* ---------- Normalización ---------- */

function parseIngredients(meal: RawMeal): Ingredient[] {
  const list: Ingredient[] = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim() ?? "";
    if (name) list.push({ name, measure });
  }
  return list;
}

function parseInstructions(text: string | null): string[] {
  if (!text) return [];
  return text
    .split(/\r?\n+/)
    .map((line) => line.replace(/^(step\s*\d+[:.)-]?|\d+[.)-])\s*/i, "").trim())
    .filter((line) => line.length > 2);
}

export function toRecipe(meal: RawMeal): Recipe {
  return {
    id: meal.idMeal,
    name: meal.strMeal,
    category: meal.strCategory,
    area: meal.strArea,
    thumbnail: meal.strMealThumb,
    instructions: parseInstructions(meal.strInstructions),
    ingredients: parseIngredients(meal),
    tags: meal.strTags ? meal.strTags.split(",").map((t) => t.trim()).filter(Boolean) : [],
    youtube: meal.strYoutube || null,
    source: meal.strSource || null,
  };
}

export function toSummary(meal: RawMeal | RawMealSummary): RecipeSummary {
  return {
    id: meal.idMeal,
    name: meal.strMeal,
    thumbnail: meal.strMealThumb,
    category: "strCategory" in meal ? meal.strCategory : undefined,
    area: "strArea" in meal ? meal.strArea : undefined,
  };
}

/* ---------- Consultas ---------- */

/** Lista de categorías. Cambia casi nunca: caché de días. */
export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("days");

  const data = await request<{ categories: RawCategory[] | null }>("categories.php");
  return (data.categories ?? []).map((c) => ({
    id: c.idCategory,
    name: c.strCategory,
    thumbnail: c.strCategoryThumb,
  }));
}

/** Recetas de una categoría. Devuelve null si la categoría no existe. */
export async function getRecipesByCategory(category: string): Promise<RecipeSummary[] | null> {
  "use cache";
  cacheLife("hours");

  const data = await request<{ meals: RawMealSummary[] | null }>(
    `filter.php?c=${encodeURIComponent(category)}`,
  );
  return data.meals ? data.meals.map(toSummary) : null;
}

/** Detalle de una receta. Devuelve null si no existe. */
export async function getRecipeById(id: string): Promise<Recipe | null> {
  "use cache";
  cacheLife("hours");

  if (!/^\d+$/.test(id)) return null;
  const data = await request<{ meals: RawMeal[] | null }>(`lookup.php?i=${id}`);
  const meal = data.meals?.[0];
  return meal ? toRecipe(meal) : null;
}

/** Búsqueda por nombre. Caché corta porque depende del texto del usuario. */
export async function searchRecipes(query: string): Promise<RecipeSummary[]> {
  "use cache";
  cacheLife("minutes");

  const data = await request<{ meals: RawMeal[] | null }>(
    `search.php?s=${encodeURIComponent(query)}`,
  );
  return (data.meals ?? []).map(toSummary);
}

/** Receta aleatoria. Sin caché a propósito: debe cambiar en cada llamada. */
export async function getRandomRecipe(): Promise<Recipe> {
  const data = await request<{ meals: RawMeal[] | null }>("random.php");
  const meal = data.meals?.[0];
  if (!meal) throw new MealDbError("TheMealDB no devolvió ninguna receta aleatoria");
  return toRecipe(meal);
}
