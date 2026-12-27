import { createFileRoute, Link } from "@tanstack/react-router";
import { Badge, Button, Card, Center, Group, Stack, Text, Title } from "@mantine/core";
import { useMutation, useQuery } from "convex/react";

import { api } from "../../convex/_generated/api";

export const Route = createFileRoute("/notifications")({
  component: NotificationsPage,
});

function NotificationsPage() {
  const notifications = useQuery(api.notifications.list, {});
  const markAllSeen = useMutation(api.notifications.markAllSeen);
  const markSeen = useMutation(api.notifications.markSeen);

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
        <Center py="xl">
          <Text c="dimmed">Pas d'autres notifications</Text>
        </Center>
      ) : (
        <Stack gap="xs">
          {notifications.map((notification) => {
            const data = notification.data as { content?: string; href?: string };
            const content = (
              <Text size="sm" fw={notification.isSeen ? 400 : 600} style={{ flex: 1 }}>
                {data.content ?? "Nouvelle notification"}
              </Text>
            );
            return (
              <Card
                key={notification._id}
                withBorder
                padding="sm"
                radius="md"
                bg={notification.isSeen ? undefined : "var(--mantine-primary-color-light)"}
              >
                <Group justify="space-between" wrap="nowrap" align="flex-start">
                  {data.href ? (
                    <Link
                      to={data.href}
                      onClick={() => void markSeen({ notificationId: notification._id })}
                      style={{ textDecoration: "none", color: "inherit", flex: 1 }}
                    >
                      {content}
                    </Link>
                  ) : (
                    content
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
