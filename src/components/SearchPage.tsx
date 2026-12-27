import { Route } from "@/routes/search";
import { Button, Collapse, Group, Select, SimpleGrid, Stack, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { usePaginatedQuery } from "convex/react";
import { IconFilter } from "@tabler/icons-react";
import { useTranslation } from "react-i18next";

import { api } from "../../convex/_generated/api";
import type { Doc } from "../../convex/_generated/dataModel";
import { FiltersBar } from "./FiltersBar";
import ItemCard from "./ItemCard";

type ItemSize = NonNullable<Doc<"items">["size"]>;
type ItemState = NonNullable<Doc<"items">["state"]>;
type ItemColor = NonNullable<Doc<"items">["colors"]>[number];

export function SearchPage() {
  const { t } = useTranslation();
  const search = Route.useSearch()
  const { query, sort, category, brand, material, size, state, color, minPrice, maxPrice } = search
  const navigate = Route.useNavigate()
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
      size: (size || undefined) as ItemSize | undefined,
      state: (state || undefined) as ItemState | undefined,
      color: (color || undefined) as ItemColor | undefined,
      minPrice: minPrice || undefined,
      maxPrice: maxPrice || undefined,
    },
    { initialNumItems: 20 },
  )

  return (
    <Stack gap="md">
      <Group justify="space-between" gap="sm">
        <Button
          variant={filtersOpen ? "light" : "subtle"}
          leftSection={<IconFilter size={18} />}
          onClick={toggle}
        >
          {t("filters.title")}
        </Button>
        <Select
          aria-label={t("sort.label")}
          data={[
            { value: "newest", label: t("sort.newest") },
            { value: "oldest", label: t("sort.oldest") },
            { value: "price", label: t("sort.price") },
          ]}
          value={sort}
          allowDeselect={false}
          w={170}
          onChange={(value) => {
            if (value) {
              void navigate({
                to: "/search",
                search: { ...search, sort: value },
                replace: true,
              })
            }
          }}
        />
      </Group>
      <Collapse expanded={filtersOpen}>
        <FiltersBar />
      </Collapse>

      {status === "LoadingFirstPage" ? null : results.length === 0 ? (
        <Text c="dimmed">
          {hasQuery ? `Aucun résultat pour "${query}"` : "Aucun article pour le moment."}
        </Text>
      ) : (
        <SimpleGrid cols={{ base: 2, sm: 3, md: 4, lg: 5 }} spacing="sm">
          {results.map((item) => (
            <ItemCard key={item._id} itemId={item._id} />
          ))}
        </SimpleGrid>
      )}
      {status === "CanLoadMore" && (
        <Button variant="light" onClick={() => loadMore(20)}>
          Voir plus
        </Button>
      )}
    </Stack>
  )
}
