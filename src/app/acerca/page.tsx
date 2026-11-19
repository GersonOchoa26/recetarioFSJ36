import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Acerca del proyecto",
  description: "Cómo se construyó Sabores del Mundo con Next.js y Vibe Coding.",
};

const STAGES = [
  { title: "Concepción", text: "Definir el problema (¿qué cocino hoy?), el público y las 6 rutas antes de escribir código." },
  { title: "Prompts", text: "Pedir cada pieza a la IA con contexto: versión de Next.js, restricciones y forma de los datos." },
  { title: "Generación iterativa", text: "Construir por capas: datos → layout → páginas → interacción, un commit por paso." },
  { title: "Validación", text: "Revisar cada respuesta de la IA con TypeScript, ESLint y la build de producción." },
  { title: "Corrección", text: "Resolver errores reales: fuentes sin red, usePathname fuera de Suspense, reglas de hooks." },
  { title: "Optimización", text: "Caché con use cache, imágenes con next/image, accesibilidad y diseño responsive." },
  { title: "Despliegue", text: "GitHub + Vercel, con las claves en variables de entorno y nunca en el repositorio." },
];

const STACK = [
  ["Next.js 16", "App Router, Cache Components y Route Handlers"],
  ["TypeScript", "Tipos para la API externa y las respuestas internas"],
  ["Tailwind CSS 4", "Diseño responsive con tokens de color propios"],
  ["TheMealDB", "API externa de recetas, consumida solo desde el servidor"],
  ["localStorage", "Favoritos persistentes sin base de datos ni cuenta"],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Acerca"
        title="Cómo se construyó esta app"
        description="Sabores del Mundo es un proyecto académico desarrollado con la metodología de Vibe Coding: la IA como copiloto y el desarrollador al mando de la calidad."
      />

      <section aria-labelledby="ciclo" className="mb-14">
        <h2 id="ciclo" className="mb-6 font-display text-2xl font-semibold">El ciclo de Vibe Coding</h2>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STAGES.map((stage, i) => (
            <li key={stage.title} className="rounded-2xl border border-line bg-white p-5">
              <span className="font-display text-3xl font-semibold text-terracotta">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-semibold">{stage.title}</h3>
              <p className="mt-1 text-sm text-ink-soft">{stage.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="stack" className="mb-14">
        <h2 id="stack" className="mb-6 font-display text-2xl font-semibold">Tecnologías</h2>
        <dl className="divide-y divide-line rounded-2xl border border-line bg-white">
          {STACK.map(([name, desc]) => (
            <div key={name} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:gap-6">
              <dt className="font-semibold sm:w-40">{name}</dt>
              <dd className="text-ink-soft">{desc}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="arquitectura">
        <h2 id="arquitectura" className="mb-4 font-display text-2xl font-semibold">Server y Client Components</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-ink p-6 text-paper">
            <h3 className="font-semibold">En el servidor</h3>
            <p className="mt-2 text-sm text-paper/80">
              Portada, categorías y detalle de receta. Consultan TheMealDB directamente con la clave de API, que nunca llega al navegador.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6">
            <h3 className="font-semibold">En el navegador</h3>
            <p className="mt-2 text-sm text-ink-soft">
              Buscador, receta aleatoria, favoritos, menú móvil y lista de ingredientes. Usan useState y useEffect, y piden datos a nuestros Route Handlers.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
