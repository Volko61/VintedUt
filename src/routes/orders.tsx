import { createFileRoute } from "@tanstack/react-router";
import { Card, Stack, Text, Title } from "@mantine/core";

export const Route = createFileRoute("/orders")({
  component: OrdersPage,
});

function OrdersPage() {
  return (
    <Stack gap="md" maw={640} mx="auto" w="100%">
      <Title order={2}>Mes commandes</Title>
      <Card withBorder padding="md" radius="md">
        <Text c="dimmed">Aucune commande pour le moment.</Text>
      </Card>
    </Stack>
  );
}
