import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { FavoritesList } from "@/components/FavoritesList";

export const metadata: Metadata = {
  title: "Mis favoritos",
  description: "Tus recetas guardadas.",
};

export default function FavoritesPage() {
  return (
    <>
      <PageHeader eyebrow="Tu recetario" title="Mis favoritos" description="Las recetas que guardaste, listas para cuando las necesites." />
      <FavoritesList />
    </>
  );
}
