import { convexQuery } from '@convex-dev/react-query';
import { Avatar, Card, Group, Rating, Stack, Text } from '@mantine/core';
import { useSuspenseQuery } from '@tanstack/react-query';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { Id } from '../../convex/_generated/dataModel';

function EvalCard({ evalId }: { evalId: Id<"evaluations"> }) {
    const { data: evaluation } = useSuspenseQuery(convexQuery(api.evaluations.read, { id: evalId }))
    if (evaluation == null) throw new Error(`Cannot find evaluation ${evalId}`)
    const { data: user } = useSuspenseQuery(convexQuery(api.users.read, { id: evaluation.authorId }))
    if (user == null) throw new Error(`Cannot find user ${evaluation.authorId}`)
    const avatarUrl = useQuery(
        api.files.get,
        user.image ? { fileId: user.image as Id<"_storage"> } : "skip",
    )
    return (
        <Card withBorder padding="sm" radius="md">
            <Group wrap="nowrap" align="flex-start">
                <Avatar src={avatarUrl} radius="xl" />
                <Stack gap={4} style={{ flex: 1 }}>
                    <Text fw={600} size="sm">{user.name}</Text>
                    <Rating value={evaluation.stars} readOnly size="sm" />
                    <Text size="sm">{evaluation.review}</Text>
                </Stack>
            </Group>
        </Card>
    )
}

export default EvalCard