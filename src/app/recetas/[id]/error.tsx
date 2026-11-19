"use client";

import Link from "next/link";
import { useEffect } from "react";

/** Error UI específico de la página de detalle (por ejemplo, si la API no responde) */
export default function RecipeError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error("[recetas/[id]]", error);
  }, [error]);

  return (
    <div role="alert" className="mx-auto max-w-lg rounded-3xl border border-terracotta/30 bg-white p-8 text-center">
      <h1 className="font-display text-2xl font-semibold">No pudimos cargar esta receta</h1>
      <p className="mt-3 text-ink-soft">
        El servicio de recetas no respondió a tiempo. Puede ser algo temporal: inténtalo de nuevo.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <button type="button" onClick={() => retry()} className="rounded-full bg-terracotta px-5 py-2.5 font-semibold text-white hover:bg-terracotta-dark">
          Reintentar
        </button>
        <Link href="/" className="rounded-full border border-ink/20 px-5 py-2.5 font-semibold hover:border-ink">
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
