"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { ApiResponse, Recipe } from "@/lib/types";
import { areaLabel, categoryLabel } from "@/lib/i18n";

type Status = "loading" | "success" | "error";

/** Llama a nuestro Route Handler y devuelve la receta o lanza un error legible */
async function requestRandomRecipe(signal?: AbortSignal): Promise<Recipe> {
  const res = await fetch("/api/recetas/aleatoria", { signal, cache: "no-store" });
  const body = (await res.json()) as ApiResponse<Recipe>;
  if (!body.ok) throw new Error(body.error);
  return body.data;
}

/**
 * Client Component que consume nuestro Route Handler /api/recetas/aleatoria.
 * - useEffect: pide la primera receta al montar (y cancela si se desmonta).
 * - useState: guarda receta, estado de carga y mensaje de error.
 */
export function RandomRecipe() {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [error, setError] = useState<string | null>(null);

  const showResult = useCallback((next: Recipe) => {
    setRecipe(next);
    setError(null);
    setStatus("success");
  }, []);

  const showError = useCallback((err: unknown) => {
    setError(err instanceof Error ? err.message : "Algo salió mal.");
    setStatus("error");
  }, []);

  // Primera receta al montar. setState solo ocurre dentro de los callbacks
  // de la promesa (no de forma síncrona en el efecto).
  useEffect(() => {
    const controller = new AbortController();
    requestRandomRecipe(controller.signal)
      .then(showResult)
      .catch((err) => {
        if (!controller.signal.aborted) showError(err);
      });
    return () => controller.abort();
  }, [showResult, showError]);

  const handleShuffle = () => {
    setStatus("loading");
    requestRandomRecipe().then(showResult).catch(showError);
  };

  return (
    <section aria-labelledby="random-title" className="overflow-hidden rounded-3xl border border-line bg-white">
      <div className="grid md:grid-cols-2">
        <div className="relative aspect-[4/3] bg-paper-deep md:aspect-auto md:min-h-80">
          {recipe && (
            <Image
              src={recipe.thumbnail}
              alt={recipe.name}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className={`object-cover transition-opacity duration-300 ${status === "loading" ? "opacity-40" : "opacity-100"}`}
            />
          )}
          {!recipe && status === "loading" && <div className="skeleton absolute inset-0" />}
        </div>

        <div className="flex flex-col justify-center gap-4 p-6 sm:p-10" aria-live="polite" aria-busy={status === "loading"}>
          <p className="text-sm font-semibold tracking-wider text-terracotta uppercase">¿No sabes qué cocinar?</p>
          <h2 id="random-title" className="font-display text-2xl font-semibold sm:text-3xl">
            {status === "error" ? "La cocina está cerrada un momento" : (recipe?.name ?? "Buscando inspiración…")}
          </h2>

          {status === "error" && <p className="text-ink-soft">{error}</p>}

          {recipe && status !== "error" && (
            <p className="text-ink-soft">
              {[categoryLabel(recipe.category), areaLabel(recipe.area)].filter(Boolean).join(" · ")} ·{" "}
              {recipe.ingredients.length} ingredientes
            </p>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            {recipe && status === "success" && (
              <Link
                href={`/recetas/${recipe.id}`}
                className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:bg-terracotta"
              >
                Ver receta
              </Link>
            )}
            <button
              type="button"
              onClick={handleShuffle}
              disabled={status === "loading"}
              className="rounded-full border border-ink/20 px-5 py-2.5 text-sm font-semibold hover:border-terracotta hover:text-terracotta disabled:cursor-wait disabled:opacity-60"
            >
              {status === "loading" ? "Eligiendo…" : status === "error" ? "Reintentar" : "Sorpréndeme otra vez"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
