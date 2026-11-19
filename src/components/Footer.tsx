import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper-deep/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          Datos de recetas por{" "}
          <a href="https://www.themealdb.com" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-terracotta">
            TheMealDB
          </a>
          .
        </p>
        <p>
          Hecho con Next.js y Vibe Coding ·{" "}
          <Link href="/acerca" className="underline underline-offset-2 hover:text-terracotta">
            Cómo se construyó
          </Link>
        </p>
      </div>
    </footer>
  );
}
