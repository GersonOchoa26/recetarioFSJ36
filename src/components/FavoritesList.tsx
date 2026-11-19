"use client";

import Link from "next/link";
import { useState } from "react";
import { useFavorites } from "./FavoritesProvider";
import { RecipeGrid } from "./RecipeCard";
import { GridSkeleton } from "./Skeletons";

export function FavoritesList() {
  const { favorites, ready, clearFavorites } = useFavorites();
  const [filter, setFilter] = useState("");
  const [confirming, setConfirming] = useState(false);

  // Hasta leer localStorage no sabemos si hay favoritos
  if (!ready) return <GridSkeleton count={4} />;

  if (favorites.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-line bg-white px-6 py-16 text-center">
        <p className="text-5xl" aria-hidden="true">🤍</p>
        <h2 className="mt-4 font-display text-2xl font-semibold">Aún no tienes favoritos</h2>
        <p className="mx-auto mt-2 max-w-md text-ink-soft">
          Toca el corazón de cualquier receta para guardarla aquí. Se quedan en este navegador, sin necesidad de cuenta.
        </p>
        <Link href="/categorias" className="mt-6 inline-block rounded-full bg-terracotta px-5 py-2.5 font-semibold text-white hover:bg-terracotta-dark">
          Explorar recetas
        </Link>
      </div>
    );
  }

  const term = filter.trim().toLowerCase();
  const visible = term ? favorites.filter((f) => f.name.toLowerCase().includes(term)) : favorites;

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative block sm:w-80">
          <span className="sr-only">Filtrar favoritos</span>
          <input
            type="search"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filtrar mis favoritos…"
            className="w-full rounded-full border border-line bg-white px-4 py-2.5 outline-none focus:border-terracotta"
          />
        </label>

        {confirming ? (
          <div className="flex items-center gap-2 text-sm">
            <span>¿Borrar los {favorites.length}?</span>
            <button
              type="button"
              onClick={() => {
                clearFavorites();
                setConfirming(false);
              }}
              className="rounded-full bg-terracotta px-4 py-2 font-semibold text-white"
            >
              Sí, borrar
            </button>
            <button type="button" onClick={() => setConfirming(false)} className="rounded-full border border-ink/20 px-4 py-2 font-semibold">
              Cancelar
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setConfirming(true)} className="self-start text-sm font-semibold text-ink-soft hover:text-terracotta sm:self-auto">
            Borrar todos
          </button>
        )}
      </div>

      {visible.length > 0 ? (
        <RecipeGrid recipes={visible} />
      ) : (
        <p className="text-ink-soft">Ningún favorito coincide con “{filter}”.</p>
      )}
    </div>
  );
}
