import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SearchClient } from "@/components/SearchClient";

export const metadata: Metadata = {
  title: "Buscar recetas",
  description: "Busca recetas por nombre en tiempo real.",
};

/** La página es un Server Component; la búsqueda interactiva vive en <SearchClient> */
export default function SearchPage() {
  return (
    <>
      <PageHeader eyebrow="Buscar" title="¿Qué se te antoja hoy?" description="Escribe el nombre de un platillo y los resultados aparecerán mientras escribes." />
      <SearchClient />
    </>
  );
}
