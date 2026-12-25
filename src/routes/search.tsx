import { createFileRoute } from "@tanstack/react-router";

import type { Infer } from "convex/values";

import type { sortValidator } from "../../convex/schema";
import { SearchPage } from "../components/SearchPage";

type ItemSearchSortOptions = Infer<typeof sortValidator>

export type ItemSearch = {
  filter: string
  query: string
  sort: ItemSearchSortOptions
  category: string
  brand: string
  material: string
  size: string
  state: string
  color: string
  minPrice: number
  maxPrice: number
}

export const Route = createFileRoute("/search")({
  component: SearchPage,
  validateSearch: (search: Record<string, unknown>): ItemSearch => {
    return {
      filter: (search.filter as string) || '',
      query: (search.query as string) || '',
      sort: (search.sort as ItemSearchSortOptions) || 'newest',
      category: (search.category as string) || '',
      brand: (search.brand as string) || '',
      material: (search.material as string) || '',
      size: (search.size as string) || '',
      state: (search.state as string) || '',
      color: (search.color as string) || '',
      minPrice: Number(search.minPrice) || 0,
      maxPrice: Number(search.maxPrice) || 0,
    }
  },
 
});

