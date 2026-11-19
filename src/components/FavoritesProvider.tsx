"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { RecipeSummary } from "@/lib/types";

/**
 * Estado global de favoritos, guardado en localStorage.
 *
 * - useState guarda la lista en memoria.
 * - useEffect la lee del navegador al montar (localStorage no existe en el servidor)
 *   y la vuelve a escribir cada vez que cambia.
 * - El evento "storage" mantiene sincronizadas varias pestañas abiertas.
 */

const STORAGE_KEY = "sabores:favoritos";

interface FavoritesContextValue {
  favorites: RecipeSummary[];
  /** false hasta que se leyó localStorage; evita parpadeos en la UI */
  ready: boolean;
  isFavorite: (id: string) => boolean;
  toggleFavorite: (recipe: RecipeSummary) => void;
  removeFavorite: (id: string) => void;
  clearFavorites: () => void;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

function readStorage(): RecipeSummary[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is RecipeSummary =>
        typeof item?.id === "string" && typeof item?.name === "string" && typeof item?.thumbnail === "string",
    );
  } catch {
    return [];
  }
}

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<RecipeSummary[]>([]);
  const [ready, setReady] = useState(false);

  // 1) Cargar desde localStorage al montar y escuchar otras pestañas
  useEffect(() => {
    const sync = () => {
      setFavorites(readStorage());
      setReady(true);
    };
    sync();

    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) sync();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // 2) Persistir cada cambio (solo después de la primera lectura)
  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Modo incógnito o almacenamiento lleno: seguimos solo en memoria
    }
  }, [favorites, ready]);

  const isFavorite = useCallback((id: string) => favorites.some((f) => f.id === id), [favorites]);

  const toggleFavorite = useCallback((recipe: RecipeSummary) => {
    setFavorites((current) =>
      current.some((f) => f.id === recipe.id)
        ? current.filter((f) => f.id !== recipe.id)
        : [
            {
              id: recipe.id,
              name: recipe.name,
              thumbnail: recipe.thumbnail,
              category: recipe.category ?? null,
              area: recipe.area ?? null,
            },
            ...current,
          ],
    );
  }, []);

  const removeFavorite = useCallback((id: string) => {
    setFavorites((current) => current.filter((f) => f.id !== id));
  }, []);

  const clearFavorites = useCallback(() => setFavorites([]), []);

  const value = useMemo(
    () => ({ favorites, ready, isFavorite, toggleFavorite, removeFavorite, clearFavorites }),
    [favorites, ready, isFavorite, toggleFavorite, removeFavorite, clearFavorites],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites debe usarse dentro de <FavoritesProvider>");
  return ctx;
}
