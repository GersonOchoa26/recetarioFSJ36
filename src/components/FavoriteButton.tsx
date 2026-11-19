"use client";

import type { RecipeSummary } from "@/lib/types";
import { useFavorites } from "./FavoritesProvider";

interface Props {
  recipe: RecipeSummary;
  /** "icon" para las tarjetas, "full" para la página de detalle */
  variant?: "icon" | "full";
}

export function FavoriteButton({ recipe, variant = "icon" }: Props) {
  const { isFavorite, toggleFavorite, ready } = useFavorites();
  const active = ready && isFavorite(recipe.id);
  const label = active ? `Quitar ${recipe.name} de favoritos` : `Guardar ${recipe.name} en favoritos`;

  const heart = (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2}>
      <path strokeLinejoin="round" d="M12 20.5s-7.5-4.6-9.3-9.4C1.5 7.8 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.5 3.3 4.3 6.6-1.8 4.8-9.3 9.4-9.3 9.4Z" />
    </svg>
  );

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={() => toggleFavorite(recipe)}
        aria-pressed={active}
        className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
          active
            ? "border-terracotta bg-terracotta text-white hover:bg-terracotta-dark"
            : "border-ink/20 bg-white text-ink hover:border-terracotta hover:text-terracotta"
        }`}
      >
        {heart}
        {active ? "En tus favoritos" : "Guardar en favoritos"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={(event) => {
        // La tarjeta completa es un enlace: evitamos navegar al pulsar el corazón
        event.preventDefault();
        event.stopPropagation();
        toggleFavorite(recipe);
      }}
      aria-pressed={active}
      aria-label={label}
      title={label}
      className={`grid h-10 w-10 place-items-center rounded-full shadow-sm backdrop-blur transition ${
        active ? "bg-terracotta text-white" : "bg-white/90 text-ink hover:text-terracotta"
      }`}
    >
      {heart}
    </button>
  );
}
