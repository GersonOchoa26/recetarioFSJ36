/**
 * Tipos del dominio de la aplicación.
 * La API de TheMealDB devuelve objetos "planos" con campos como
 * strIngredient1..20; aquí los normalizamos a estructuras más cómodas.
 */

/** Respuesta cruda de TheMealDB para una receta completa */
export interface RawMeal {
  idMeal: string;
  strMeal: string;
  strCategory: string | null;
  strArea: string | null;
  strInstructions: string | null;
  strMealThumb: string;
  strTags: string | null;
  strYoutube: string | null;
  strSource: string | null;
  [key: `strIngredient${number}` | `strMeasure${number}`]: string | null | undefined;
}

/** Respuesta cruda de filter.php (solo datos mínimos) */
export interface RawMealSummary {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
}

export interface RawCategory {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
}

export interface Ingredient {
  name: string;
  measure: string;
}

/** Receta normalizada para la UI */
export interface Recipe {
  id: string;
  name: string;
  category: string | null;
  area: string | null;
  thumbnail: string;
  instructions: string[];
  ingredients: Ingredient[];
  tags: string[];
  youtube: string | null;
  source: string | null;
}

/** Versión ligera que se usa en listados, búsquedas y favoritos */
export interface RecipeSummary {
  id: string;
  name: string;
  thumbnail: string;
  category?: string | null;
  area?: string | null;
}

export interface Category {
  id: string;
  name: string;
  thumbnail: string;
}

/** Forma estándar de las respuestas de nuestros Route Handlers */
export type ApiResponse<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };
