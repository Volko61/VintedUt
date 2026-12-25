import { createFileRoute } from "@tanstack/react-router";
import { SimpleGrid, Stack, Text, Title } from "@mantine/core";
import { useQuery } from "convex/react";

import { api } from "../../convex/_generated/api";
import ItemCard from "@/components/ItemCard";

export const Route = createFileRoute("/favorites")({
  component: FavoritesPage,
});

function FavoritesPage() {
  const items = useQuery(api.items.listLiked, {});

  return (
    <Stack gap="md">
      <Title order={2}>Articles favoris</Title>
      {items === undefined ? null : items.length === 0 ? (
        <Text c="dimmed">Aucun article favori pour le moment.</Text>
      ) : (
        <SimpleGrid cols={{ base: 2, sm: 3, md: 4, lg: 5 }} spacing="sm">
          {items.map((item) => (
            <ItemCard key={item._id} itemId={item._id} />
          ))}
        </SimpleGrid>
      )}
    </Stack>
  );
}
