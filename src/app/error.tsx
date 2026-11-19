"use client";

import Link from "next/link";
import { useEffect } from "react";

/** Error UI general: atrapa errores de cualquier página que no tenga su propio error.tsx */
export default function GlobalSegmentError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const digest = error instanceof Error && "digest" in error ? String(error.digest) : null;

  return (
    <div role="alert" className="mx-auto max-w-lg py-16 text-center">
      <p className="font-display text-6xl">🔥</p>
      <h1 className="mt-4 font-display text-3xl font-semibold">Algo se quemó en la cocina</h1>
      <p className="mt-3 text-ink-soft">Ocurrió un error inesperado al cargar esta página.</p>
      {digest && <p className="mt-2 font-mono text-xs text-ink-soft">Código: {digest}</p>}
      <div className="mt-8 flex justify-center gap-3">
        <button type="button" onClick={() => retry()} className="rounded-full bg-terracotta px-5 py-2.5 font-semibold text-white hover:bg-terracotta-dark">
          Intentar de nuevo
        </button>
        <Link href="/" className="rounded-full border border-ink/20 px-5 py-2.5 font-semibold hover:border-ink">
          Ir al inicio
        </Link>
      </div>
    </div>
  );
}
