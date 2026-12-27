import { Link } from '@tanstack/react-router'
import { Card, Group, Stack, Text } from '@mantine/core';
import type { FunctionReturnType } from "convex/server";
import { api } from "../../convex/_generated/api";
import { useSuspenseQuery } from '@tanstack/react-query';
import { convexQuery } from '@convex-dev/react-query';
import { UserAvatar } from './UserAvatar';

export type Conversation = FunctionReturnType<typeof api.conversations.listMine>[number];

function ConversationItem({ conversation }: { conversation: Conversation }) {
    const { data: me } = useSuspenseQuery(convexQuery(api.users.me, {}))
    const { data: seller } = useSuspenseQuery(convexQuery(api.users.read, { id: conversation.seller }))
    const { data: buyer } = useSuspenseQuery(convexQuery(api.users.read, { id: conversation.buyer }))
    const { data: item } = useSuspenseQuery(convexQuery(api.items.read, { id: conversation.itemId }))
    const { data: latestMessage } = useSuspenseQuery(convexQuery(
        api.conversations.latestMessage, {
        conversationId: conversation._id
    }))
    if (me == null) throw Error("Cannot find me")
    if (seller == null) throw Error("Cannot find the seller")
    if (buyer == null) throw Error("Cannot find the buyer")
    if (item == null) throw Error("Cannot find the item")
    const otherPerson = me._id === seller._id ? buyer : seller
    return (
        <Link
            to="/messages/$conversationId"
            params={{ conversationId: conversation._id }}
            style={{ textDecoration: 'none', color: 'inherit' }}
        >
            <Card withBorder padding="sm" radius="md">
                <Group wrap="nowrap">
                    <UserAvatar image={otherPerson.image} alt={otherPerson.name} radius="xl" />
                    <Stack gap={0} style={{ flex: 1, minWidth: 0 }}>
                        <Group justify="space-between" wrap="nowrap">
                            <Text fw={600} size="sm">{otherPerson.name}</Text>
                            <Text size="xs" c="dimmed">
                                {new Date(latestMessage?._creationTime ?? conversation._creationTime).toLocaleDateString('fr-FR')}
                            </Text>
                        </Group>
                        <Text size="sm" c="dimmed" lineClamp={1}>{latestMessage?.content}</Text>
                    </Stack>
                </Group>
            </Card>
        </Link>
    )
}

export default ConversationItem