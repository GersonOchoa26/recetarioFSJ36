"use client";

import { useEffect, useState } from "react";
import type { ApiResponse, RecipeSummary } from "@/lib/types";
import { RecipeGrid } from "./RecipeCard";
import { GridSkeleton } from "./Skeletons";

const SUGGESTIONS = ["pollo", "pasta", "curry", "tacos", "salmon", "cake", "soup", "rice"];
const MIN_CHARS = 2;

interface SearchResult {
  key: string;
  recipes?: RecipeSummary[];
  error?: string;
}

/**
 * Buscador en tiempo real.
 * - useState: texto escrito, texto "debounced", resultado y reintentos.
 * - useEffect #1: espera 400 ms sin teclear antes de buscar (debounce).
 * - useEffect #2: llama a /api/recetas y cancela la petición anterior si cambia el texto.
 * El estado de carga se deriva comparando la búsqueda actual con la última resuelta.
 */
export function SearchClient() {
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<SearchResult | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(query.trim()), 400);
    return () => clearTimeout(timer);
  }, [query]);

  const requestKey = `${debounced.toLowerCase()}#${attempt}`;

  useEffect(() => {
    if (debounced.length < MIN_CHARS) return;
    const controller = new AbortController();

    fetch(`/api/recetas?q=${encodeURIComponent(debounced)}`, { signal: controller.signal })
      .then(async (res) => {
        const body = (await res.json()) as ApiResponse<RecipeSummary[]>;
        if (!body.ok) throw new Error(body.error);
        return body.data;
      })
      .then((recipes) => setResult({ key: requestKey, recipes }))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setResult({ key: requestKey, error: err instanceof Error ? err.message : "Error de red" });
      });

    return () => controller.abort();
  }, [debounced, requestKey]);

  const active = debounced.length >= MIN_CHARS;
  const loading = active && result?.key !== requestKey;
  const current = active && !loading ? result : null;

  return (
    <div>
      <form role="search" onSubmit={(e) => { e.preventDefault(); setDebounced(query.trim()); }} className="relative">
        <label htmlFor="buscar" className="sr-only">
          Buscar recetas por nombre
        </label>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="pointer-events-none absolute top-1/2 left-5 h-5 w-5 -translate-y-1/2 text-ink-soft" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          id="buscar"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ej. chicken, lasagne, curry…"
          autoComplete="off"
          maxLength={60}
          className="w-full rounded-full border border-line bg-white py-4 pr-5 pl-13 text-lg shadow-sm placeholder:text-ink-soft/70 focus:border-terracotta focus:ring-4 focus:ring-terracotta/15 focus-visible:outline-none"
        />
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-ink-soft">Prueba con:</span>
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setQuery(s)}
            className="rounded-full border border-line bg-white px-3 py-1 hover:border-terracotta hover:text-terracotta"
          >
            {s}
          </button>
        ))}
      </div>

      <div className="mt-10" aria-live="polite">
        {!active && (
          <p className="text-ink-soft">
            {query.trim().length > 0 && query.trim().length < MIN_CHARS
              ? `Escribe al menos ${MIN_CHARS} letras.`
              : "Los nombres de las recetas están en inglés: busca “chicken” en lugar de “pollo” para más resultados."}
          </p>
        )}

        {loading && <GridSkeleton count={4} />}

        {current?.error && (
          <div role="alert" className="rounded-2xl border border-terracotta/30 bg-white p-6">
            <p className="font-semibold">No se pudo completar la búsqueda.</p>
            <p className="mt-1 text-ink-soft">{current.error}</p>
            <button type="button" onClick={() => setAttempt((n) => n + 1)} className="mt-4 rounded-full bg-terracotta px-4 py-2 text-sm font-semibold text-white">
              Reintentar
            </button>
          </div>
        )}

        {current?.recipes && current.recipes.length === 0 && (
          <p className="text-ink-soft">
            No encontramos recetas para “<strong className="text-ink">{debounced}</strong>”. Prueba con otra palabra.
          </p>
        )}

        {current?.recipes && current.recipes.length > 0 && (
          <>
            <p className="mb-5 text-sm text-ink-soft">
              {current.recipes.length} {current.recipes.length === 1 ? "resultado" : "resultados"} para “{debounced}”
            </p>
            <RecipeGrid recipes={current.recipes} />
          </>
        )}
      </div>
    </div>
  );
}
