/** Esqueletos reutilizados por los archivos loading.tsx y los <Suspense> */

export function CardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white">
      <div className="skeleton aspect-[4/3]" />
      <div className="space-y-2 p-4">
        <div className="skeleton h-3 w-1/3 rounded" />
        <div className="skeleton h-5 w-4/5 rounded" />
      </div>
    </div>
  );
}

export function GridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div role="status" aria-label="Cargando recetas">
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: count }, (_, i) => (
          <li key={i}>
            <CardSkeleton />
          </li>
        ))}
      </ul>
      <span className="sr-only">Cargando…</span>
    </div>
  );
}

export function HeaderSkeleton() {
  return (
    <div className="mb-8 space-y-3">
      <div className="skeleton h-4 w-24 rounded" />
      <div className="skeleton h-10 w-2/3 max-w-md rounded" />
      <div className="skeleton h-4 w-1/2 max-w-sm rounded" />
    </div>
  );
}
