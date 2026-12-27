import { createFileRoute, Outlet, useMatch } from "@tanstack/react-router";
import { Center, Stack, Text, Title } from "@mantine/core";
import { useTranslation } from "react-i18next";

import { api } from "../../convex/_generated/api";
import { useSuspenseQuery } from "@tanstack/react-query";
import { convexQuery } from "@convex-dev/react-query";
import ConversationItem from "@/components/ConversationItem";

export const Route = createFileRoute("/messages")({
  component: MessagesPage,
});

function MessagesPage() {
  const { t } = useTranslation();
  const inConversation = useMatch({
    from: "/messages/$conversationId",
    shouldThrow: false,
  });
  const { data: getMine } = useSuspenseQuery(
    convexQuery(api.conversations.listMine, {}),
  );

  if (inConversation) {
    return <Outlet />;
  }

  return (
    <Stack gap="md" maw={720} mx="auto" w="100%">
      <Title order={2}>{t("nav.messages")}</Title>
      {getMine.length === 0 ? (
        <Center py="xl">
          <Text c="dimmed">Aucune conversation pour le moment.</Text>
        </Center>
      ) : (
        <Stack gap="sm">
          {getMine.map((conversation) => (
            <ConversationItem key={conversation._id} conversation={conversation} />
          ))}
        </Stack>
      )}
      <Outlet />
    </Stack>
  );
}
