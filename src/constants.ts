import type { Doc } from "../convex/_generated/dataModel";

export type ItemState = NonNullable<Doc<"items">["state"]>;
export type ItemSize = NonNullable<Doc<"items">["size"]>;
export type ItemColor = NonNullable<Doc<"items">["colors"]>[number];

export const SIZES: ItemSize[] = ["XXS", "XS", "S", "M", "L", "XL", "XXL"];

export const STATE_OPTIONS: { value: ItemState; label: string }[] = [
  { value: "broken", label: "Pour pièce" },
  { value: "bad", label: "Mauvais état" },
  { value: "okay", label: "État moyen" },
  { value: "good", label: "Bon état" },
  { value: "verygood", label: "Très bon état" },
];

export const STATE_LABELS: Record<ItemState, string> = Object.fromEntries(
  STATE_OPTIONS.map((option) => [option.value, option.label]),
) as Record<ItemState, string>;

export const COLORS: { value: ItemColor; label: string }[] = [
  { value: "black", label: "Noir" },
  { value: "white", label: "Blanc" },
  { value: "gray", label: "Gris" },
  { value: "blue", label: "Bleu" },
  { value: "red", label: "Rouge" },
  { value: "green", label: "Vert" },
  { value: "yellow", label: "Jaune" },
  { value: "brown", label: "Marron" },
  { value: "pink", label: "Rose" },
  { value: "purple", label: "Violet" },
  { value: "orange", label: "Orange" },
  { value: "beige", label: "Beige" },
  { value: "multicolor", label: "Multicolore" },
];

export const COLOR_LABELS: Record<ItemColor, string> = Object.fromEntries(
  COLORS.map((color) => [color.value, color.label]),
) as Record<ItemColor, string>;

export const CATEGORIES = [
  "Vêtements",
  "Chaussures",
  "Accessoires",
  "Sacs",
  "Autres",
];

export const BRANDS = [
  "Nike",
  "Adidas",
  "Zara",
  "H&M",
  "Levi's",
  "Uniqlo",
  "Autre",
];

export const MATERIALS = [
  "Coton",
  "Laine",
  "Cuir",
  "Lin",
  "Synthétique",
  "Autre",
];

export const DEFAULT_SEARCH = {
  filter: "",
  query: "",
  sort: "newest" as const,
  category: "",
  brand: "",
  material: "",
  size: "",
  state: "",
  color: "",
  minPrice: 0,
  maxPrice: 0,
};
