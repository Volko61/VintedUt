import { createFileRoute, Link } from "@tanstack/react-router";
import { Badge, Button, Card, Group, Stack, Text, Title } from "@mantine/core";
import { useMutation, useQuery } from "convex/react";

import { api } from "../../convex/_generated/api";

export const Route = createFileRoute("/notifications")({
  component: NotificationsPage,
});

function NotificationsPage() {
  const notifications = useQuery(api.notifications.list, {});
  const markAllSeen = useMutation(api.notifications.markAllSeen);

  return (
    <Stack gap="md" maw={720} mx="auto" w="100%">
      <Group justify="space-between">
        <Title order={2}>Notifications</Title>
        <Button
          variant="light"
          size="xs"
          onClick={() => void markAllSeen({})}
        >
          Tout marquer comme lu
        </Button>
      </Group>

      {notifications === undefined ? null : notifications.length === 0 ? (
        <Text c="dimmed">Pas d'autres notifications</Text>
      ) : (
        <Stack gap="xs">
          {notifications.map((notification) => {
            const data = notification.data as { content?: string; href?: string };
            return (
              <Card key={notification._id} withBorder padding="sm" radius="md">
                <Group justify="space-between" wrap="nowrap">
                  {data.href ? (
                    <Link
                      to={data.href}
                      style={{ textDecoration: "none", color: "inherit", flex: 1 }}
                    >
                      <Text size="sm">{data.content ?? "Nouvelle notification"}</Text>
                    </Link>
                  ) : (
                    <Text size="sm" style={{ flex: 1 }}>
                      {data.content ?? "Nouvelle notification"}
                    </Text>
                  )}
                  {!notification.isSeen && <Badge size="xs">Nouveau</Badge>}
                </Group>
                <Text size="xs" c="dimmed" mt={4}>
                  {new Date(notification.createdAt).toLocaleString("fr-FR")}
                </Text>
              </Card>
            );
          })}
        </Stack>
      )}
    </Stack>
  );
}
