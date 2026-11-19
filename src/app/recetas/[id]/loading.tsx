export default function Loading() {
  return (
    <div role="status" aria-label="Cargando receta">
      <div className="skeleton mb-6 h-4 w-60 rounded" />
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div className="skeleton aspect-square rounded-3xl" />
        <div className="space-y-4">
          <div className="skeleton h-4 w-40 rounded" />
          <div className="skeleton h-12 w-4/5 rounded" />
          <div className="skeleton h-12 w-3/5 rounded" />
          <div className="flex gap-3 pt-6">
            <div className="skeleton h-11 w-48 rounded-full" />
            <div className="skeleton h-11 w-32 rounded-full" />
          </div>
        </div>
      </div>
      <span className="sr-only">Cargando receta…</span>
    </div>
  );
}
