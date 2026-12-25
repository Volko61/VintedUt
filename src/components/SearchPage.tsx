import { Route } from "@/routes/search";
import { Button, Collapse, SimpleGrid, Stack, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { usePaginatedQuery } from "convex/react";
import { IconFilter } from "@tabler/icons-react";
import { useTranslation } from "react-i18next";

import { api } from "../../convex/_generated/api";
import { FiltersBar } from "./FiltersBar";
import ItemCard from "./ItemCard";

export function SearchPage() {
  const { t } = useTranslation();
  const { query, sort, category, brand, material, size, state, color, minPrice, maxPrice } =
    Route.useSearch()
  const hasQuery = query.trim() !== ""
  const [filtersOpen, { toggle }] = useDisclosure(false)

  const { results, status, loadMore } = usePaginatedQuery(
    api.items.search,
    {
      searchString: query,
      sort,
      category: category || undefined,
      brand: brand || undefined,
      material: material || undefined,
      size: (size || undefined) as "XXS" | "XS" | "S" | "M" | "L" | "XL" | "XXL" | undefined,
      state: (state || undefined) as "broken" | "bad" | "okay" | "good" | "verygood" | undefined,
      color: (color || undefined) as "black" | "white" | "gray" | "blue" | "red" | "green" | "yellow" | "brown" | "pink" | "purple" | "orange" | "beige" | "multicolor" | undefined,
      minPrice: minPrice || undefined,
      maxPrice: maxPrice || undefined,
    },
    { initialNumItems: 10 },
  )

  if (status === "LoadingFirstPage") return null
  if (hasQuery && results.length === 0 && status === "Exhausted") {
    return <Text c="dimmed">Aucun résultat pour "{query}"</Text>
  }

  return (
    <Stack gap="md">
      <Button
        variant="subtle"
        leftSection={<IconFilter size={18} />}
        onClick={toggle}
        w="fit-content"
      >
        {t("filters.title")}
      </Button>
      <Collapse expanded={filtersOpen}>
        <FiltersBar />
      </Collapse>

      <SimpleGrid cols={{ base: 2, sm: 3, md: 4, lg: 5 }} spacing="sm">
        {results.map((item) =>
          <ItemCard key={item._id} itemId={item._id} />)}
      </SimpleGrid>
      {status === "CanLoadMore" && (
        <Button mt="md" variant="light" onClick={() => loadMore(10)}>Voir plus</Button>
      )}
    </Stack>
  );
}
