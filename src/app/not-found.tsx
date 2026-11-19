import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg py-16 text-center">
      <p className="font-display text-7xl font-semibold text-terracotta">404</p>
      <h1 className="mt-4 font-display text-3xl font-semibold">Página no encontrada</h1>
      <p className="mt-3 text-ink-soft">La página que buscas no existe o fue movida.</p>
      <Link href="/" className="mt-8 inline-block rounded-full bg-terracotta px-5 py-2.5 font-semibold text-white hover:bg-terracotta-dark">
        Volver al inicio
      </Link>
    </div>
  );
}
