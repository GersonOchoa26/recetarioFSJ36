import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/lib/types";
import { categoryBlurb, categoryLabel } from "@/lib/i18n";

export function CategoryCard({ category, compact = false }: { category: Category; compact?: boolean }) {
  return (
    <Link
      href={`/categorias/${encodeURIComponent(category.name)}`}
      className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-white p-4 transition hover:border-terracotta hover:shadow-md"
    >
      <div className="relative h-16 w-20 shrink-0 sm:h-20 sm:w-24">
        <Image
          src={category.thumbnail}
          alt=""
          fill
          sizes="96px"
          className="object-contain transition duration-300 group-hover:scale-110"
        />
      </div>
      <div className="min-w-0">
        <h3 className="font-display text-lg font-semibold group-hover:text-terracotta">{categoryLabel(category.name)}</h3>
        {!compact && <p className="mt-1 text-sm text-ink-soft">{categoryBlurb(category.name)}</p>}
      </div>
    </Link>
  );
}
