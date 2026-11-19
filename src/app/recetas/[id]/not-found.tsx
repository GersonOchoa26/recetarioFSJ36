import Link from "next/link";

export default function RecipeNotFound() {
  return (
    <div className="mx-auto max-w-lg py-16 text-center">
      <p className="font-display text-6xl">🍽️</p>
      <h1 className="mt-4 font-display text-3xl font-semibold">Esta receta no está en el menú</h1>
      <p className="mt-3 text-ink-soft">Puede que el enlace esté mal escrito o que la receta ya no exista.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/buscar" className="rounded-full bg-terracotta px-5 py-2.5 font-semibold text-white hover:bg-terracotta-dark">
          Buscar otra receta
        </Link>
        <Link href="/" className="rounded-full border border-ink/20 px-5 py-2.5 font-semibold hover:border-ink">
          Ir al inicio
        </Link>
      </div>
    </div>
  );
}
