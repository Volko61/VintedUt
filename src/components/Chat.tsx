import { convexQuery } from "@convex-dev/react-query";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useMutation, usePaginatedQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Doc, Id } from "../../convex/_generated/dataModel";
import { Avatar, Button, Card, Group, Paper, Stack, Text, TextInput } from "@mantine/core";
import { useState } from "react";

export function Chat({ conversationId }: { conversationId: Id<"conversations"> }) {
  const { data: conversation } = useSuspenseQuery(
    convexQuery(api.conversations.read, { id: conversationId }),
  );
  const { results: messages } = usePaginatedQuery(
    api.conversations.get, { conversationId }, { initialNumItems: 5 },
  );
  if (!conversation) throw new Error(`Conversation ${conversationId} not found`)
  const { data: me } = useSuspenseQuery(convexQuery(api.users.me, {}))
  const { data: seller } = useSuspenseQuery(convexQuery(api.users.read, { id: conversation.seller }))
  const { data: buyer } = useSuspenseQuery(convexQuery(api.users.read, { id: conversation.buyer }))
  const { data: item } = useSuspenseQuery(convexQuery(api.items.read, { id: conversation.itemId }))
  if (me == null) throw Error("Cannot find me")
  if (seller == null) throw Error("Cannot find the seller")
  if (buyer == null) throw Error("Cannot find the buyer")
  if (item == null) throw Error("Cannot find the item")
  const [message, setMessage] = useState("")
  const sendMessage = useMutation(api.conversations.send);

  const send = () => {
    const content = message.trim();
    if (!content) return;
    void sendMessage({ content, conversationId });
    setMessage("");
  };

  return (
    <Stack gap="md">
      <Card withBorder padding="sm" radius="md">
        <Group justify="space-between">
          <Stack gap={0}>
            <Text fw={600}>{item.title}</Text>
            <Text size="sm" fw={700}>{item.price}€</Text>
          </Stack>
          <Button variant="light" size="xs">Faire une offre</Button>
        </Group>
      </Card>

      <Stack gap="xs">
        {messages.map((message) => (
          <ChatMessage key={message._id} message={message} isMine={message.authorId === me._id} />
        ))}
      </Stack>

      <Group>
        <TextInput
          flex={1}
          placeholder="Écris un message..."
          value={message}
          onChange={(e) => setMessage(e.currentTarget.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") send();
          }}
        />
        <Button onClick={send}>Envoyer</Button>
      </Group>
    </Stack>
  );
}

function ChatMessage({ message, isMine }: { message: Doc<"messages">; isMine: boolean }) {
  const { data: user } = useSuspenseQuery(
    convexQuery(api.users.read, { id: message.authorId }),
  );
  if (!user) throw new Error(`User ${message.authorId} not found`)

  return (
    <Group justify={isMine ? "flex-end" : "flex-start"} wrap="nowrap">
      {!isMine && <Avatar size="sm" radius="xl" />}
      <Paper
        withBorder
        p="xs"
        radius="md"
        bg={isMine ? "var(--mantine-primary-color-light)" : undefined}
      >
        <Text size="sm">{message.content}</Text>
      </Paper>
    </Group>
  );
}
