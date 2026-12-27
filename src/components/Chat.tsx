import { convexQuery } from "@convex-dev/react-query";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useMutation, usePaginatedQuery, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Doc, Id } from "../../convex/_generated/dataModel";
import { Button, Card, Group, Image, Paper, ScrollArea, Stack, Text, TextInput } from "@mantine/core";
import { IconArrowLeft } from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { OfferModal } from "./OfferModal";
import { UserAvatar } from "./UserAvatar";

const chatHeight =
  "calc(100dvh - var(--app-shell-header-offset, 0px) - var(--app-shell-footer-offset, 0px) - 2 * var(--app-shell-padding, 16px))";

export function Chat({ conversationId }: { conversationId: Id<"conversations"> }) {
  const { t } = useTranslation();
  const { data: conversation } = useSuspenseQuery(
    convexQuery(api.conversations.read, { id: conversationId }),
  );
  const { results: messages } = usePaginatedQuery(
    api.conversations.get, { conversationId }, { initialNumItems: 20 },
  );
  if (!conversation) throw new Error(`Conversation ${conversationId} not found`)
  const { data: me } = useSuspenseQuery(convexQuery(api.users.me, {}))
  const { data: seller } = useSuspenseQuery(convexQuery(api.users.read, { id: conversation.seller }))
  const { data: buyer } = useSuspenseQuery(convexQuery(api.users.read, { id: conversation.buyer }))
  const { data: item } = useSuspenseQuery(convexQuery(api.items.read, { id: conversation.itemId }))
  const imageUrl = useQuery(
    api.files.get,
    item?.imageIds[0] ? { fileId: item.imageIds[0] } : "skip",
  );
  if (me == null) throw Error("Cannot find me")
  if (seller == null) throw Error("Cannot find the seller")
  if (buyer == null) throw Error("Cannot find the buyer")
  if (item == null) throw Error("Cannot find the item")
  const [message, setMessage] = useState("")
  const [offerOpen, setOfferOpen] = useState(false)
  const sendMessage = useMutation(api.conversations.send);
  const viewportRef = useRef<HTMLDivElement>(null);

  const orderedMessages = [...messages].reverse();

  useEffect(() => {
    const viewport = viewportRef.current;
    if (viewport) viewport.scrollTop = viewport.scrollHeight;
  }, [orderedMessages.length]);

  const send = () => {
    const content = message.trim();
    if (!content) return;
    void sendMessage({ content, conversationId });
    setMessage("");
  };

  return (
    <Stack
      gap="sm"
      maw={720}
      mx="auto"
      w="100%"
      style={{ height: chatHeight, minHeight: 360 }}
    >
      <Link
        to="/messages"
        style={{
          textDecoration: "none",
          color: "inherit",
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          width: "fit-content",
        }}
      >
        <IconArrowLeft size={18} />
        <Text fw={500}>{t("nav.messages")}</Text>
      </Link>

      <Card withBorder padding="xs" radius="md">
        <Group justify="space-between" wrap="nowrap">
          <Link
            to="/items/$itemId"
            params={{ itemId: item._id }}
            style={{ textDecoration: "none", color: "inherit", flex: 1, minWidth: 0 }}
          >
            <Group wrap="nowrap">
              <Image src={imageUrl} w={48} h={48} radius="md" fit="cover" />
              <Stack gap={0} style={{ minWidth: 0 }}>
                <Text fw={600} size="sm" lineClamp={1}>{item.title}</Text>
                <Text size="sm" fw={700}>{item.price}€</Text>
              </Stack>
            </Group>
          </Link>
          <Button variant="light" size="xs" onClick={() => setOfferOpen(true)}>
            Faire une offre
          </Button>
        </Group>
      </Card>

      <ScrollArea
        flex={1}
        viewportRef={viewportRef}
        type="auto"
        style={{ minHeight: 0 }}
        px={4}
      >
        <Stack gap="xs" py="xs">
          {orderedMessages.length === 0 ? (
            <Text size="sm" c="dimmed" ta="center" py="md">
              Commence la conversation !
            </Text>
          ) : (
            orderedMessages.map((msg) => (
              <ChatMessage key={msg._id} message={msg} isMine={msg.authorId === me._id} />
            ))
          )}
        </Stack>
      </ScrollArea>

      <Group wrap="nowrap" gap="xs">
        <TextInput
          flex={1}
          placeholder="Écris un message..."
          value={message}
          onChange={(e) => setMessage(e.currentTarget.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") send();
          }}
        />
        <Button onClick={send} disabled={!message.trim()}>Envoyer</Button>
      </Group>

      <OfferModal
        opened={offerOpen}
        onClose={() => setOfferOpen(false)}
        title={item.title}
        currentPrice={item.price}
        onSubmit={(price) => {
          void sendMessage({ content: `Faire une offre : ${price}€`, conversationId });
          setOfferOpen(false);
        }}
      />
    </Stack>
  );
}

function ChatMessage({ message, isMine }: { message: Doc<"messages">; isMine: boolean }) {
  const { data: user } = useSuspenseQuery(
    convexQuery(api.users.read, { id: message.authorId }),
  );
  if (!user) throw new Error(`User ${message.authorId} not found`)

  return (
    <Group justify={isMine ? "flex-end" : "flex-start"} wrap="nowrap" align="flex-end" gap="xs">
      {!isMine && <UserAvatar image={user.image} size="sm" radius="xl" />}
      <Stack gap={2} align={isMine ? "flex-end" : "flex-start"} style={{ maxWidth: "75%" }}>
        {!isMine && (
          <Text size="xs" c="dimmed" px={4}>{user.name}</Text>
        )}
        <Paper
          p="xs"
          px="sm"
          radius="lg"
          bg={isMine ? "var(--mantine-primary-color-filled)" : "var(--mantine-color-default)"}
          c={isMine ? "white" : undefined}
          withBorder={!isMine}
        >
          <Text size="sm">{message.content}</Text>
        </Paper>
      </Stack>
    </Group>
  );
}
