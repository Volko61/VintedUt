import { createFileRoute } from "@tanstack/react-router";
import { Card, Stack, Text, Title } from "@mantine/core";

export const Route = createFileRoute("/wallet")({
  component: WalletPage,
});

function WalletPage() {
  return (
    <Stack gap="md" maw={640} mx="auto" w="100%">
      <Title order={2}>Porte-monnaie</Title>
      <Card withBorder padding="md" radius="md">
        <Text size="sm" c="dimmed">Solde disponible</Text>
        <Text fw={700} size="xl">0,00 €</Text>
      </Card>
    </Stack>
  );
}
