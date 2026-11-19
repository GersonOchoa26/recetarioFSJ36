import { HeaderSkeleton } from "@/components/Skeletons";

export default function Loading() {
  return (
    <div role="status" aria-label="Cargando categorías">
      <HeaderSkeleton />
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 9 }, (_, i) => (
          <li key={i} className="skeleton h-28 rounded-2xl" />
        ))}
      </ul>
    </div>
  );
}
