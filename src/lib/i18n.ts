/**
 * TheMealDB solo publica datos en inglés. Estos diccionarios traducen
 * las categorías y regiones para mostrarlas en español; si llega un valor
 * nuevo que no conocemos, se muestra el original.
 */

export const CATEGORY_INFO: Record<string, { label: string; blurb: string }> = {
  Beef: { label: "Res", blurb: "Guisos, asados y cortes para los amantes de la carne." },
  Breakfast: { label: "Desayuno", blurb: "Ideas para empezar el día con energía." },
  Chicken: { label: "Pollo", blurb: "La proteína más versátil, en mil estilos." },
  Dessert: { label: "Postres", blurb: "Pasteles, tartas y dulces para cerrar con broche de oro." },
  Goat: { label: "Cabra", blurb: "Recetas tradicionales con carne de cabra." },
  Lamb: { label: "Cordero", blurb: "Platillos aromáticos de cocción lenta." },
  Miscellaneous: { label: "Varios", blurb: "Lo que no cabe en otra categoría, pero vale la pena." },
  Pasta: { label: "Pasta", blurb: "Clásicos italianos y versiones creativas." },
  Pork: { label: "Cerdo", blurb: "Del lechón a las costillas glaseadas." },
  Seafood: { label: "Mariscos", blurb: "Pescados y mariscos frescos del mar a la mesa." },
  Side: { label: "Guarniciones", blurb: "Acompañamientos que completan cualquier plato." },
  Starter: { label: "Entradas", blurb: "Bocados para abrir el apetito." },
  Vegan: { label: "Vegano", blurb: "Cocina 100 % vegetal llena de sabor." },
  Vegetarian: { label: "Vegetariano", blurb: "Sin carne y sin renunciar a nada." },
};

const AREA_LABELS: Record<string, string> = {
  American: "Estadounidense",
  Argentinian: "Argentina",
  Australian: "Australiana",
  British: "Británica",
  Canadian: "Canadiense",
  Chinese: "China",
  Croatian: "Croata",
  Dutch: "Neerlandesa",
  Egyptian: "Egipcia",
  Filipino: "Filipina",
  French: "Francesa",
  Greek: "Griega",
  Indian: "India",
  Irish: "Irlandesa",
  Italian: "Italiana",
  Jamaican: "Jamaiquina",
  Japanese: "Japonesa",
  Kenyan: "Keniana",
  Malaysian: "Malasia",
  Mexican: "Mexicana",
  Moroccan: "Marroquí",
  Norwegian: "Noruega",
  Polish: "Polaca",
  Portuguese: "Portuguesa",
  Russian: "Rusa",
  "Saudi Arabian": "Saudí",
  Slovakian: "Eslovaca",
  Spanish: "Española",
  Syrian: "Siria",
  Thai: "Tailandesa",
  Tunisian: "Tunecina",
  Turkish: "Turca",
  Ukrainian: "Ucraniana",
  Uruguayan: "Uruguaya",
  Venezulan: "Venezolana", // la API lo escribe así
  Vietnamese: "Vietnamita",
  Unknown: "Internacional",
};

export function categoryLabel(name: string | null | undefined): string {
  if (!name) return "Sin categoría";
  return CATEGORY_INFO[name]?.label ?? name;
}

export function categoryBlurb(name: string): string {
  return CATEGORY_INFO[name]?.blurb ?? "Descubre las recetas de esta categoría.";
}

export function areaLabel(name: string | null | undefined): string | null {
  if (!name) return null;
  return AREA_LABELS[name] ?? name;
}
