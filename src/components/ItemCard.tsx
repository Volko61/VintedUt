import { convexQuery } from '@convex-dev/react-query'
import { ActionIcon, AspectRatio, Card, CardSection, Image, Stack, Text } from '@mantine/core'
import { useSuspenseQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { api } from '../../convex/_generated/api'
import { Id } from '../../convex/_generated/dataModel'
import { useMutation } from 'convex/react'
import { IconHeart } from '@tabler/icons-react'
import { STATE_LABELS } from '../constants'

export default function ItemCard({ itemId }: { itemId: Id<"items"> }) {
    const { data: item } = useSuspenseQuery(convexQuery(api.items.read, { id: itemId }))
    if (item == null) throw Error(`Cannot find the item ${itemId}`)
    const { data: likeValue } = useSuspenseQuery(
        convexQuery(api.items.getLikeValue, { itemId }),
    );

    const doLike = useMutation(api.items.like);

    const { data: imageUrl } = useSuspenseQuery(convexQuery(api.files.get, { fileId: item.imageIds[0] }))
    const subtitle = [item.size, item.state && STATE_LABELS[item.state]].filter(Boolean).join(' · ')
    return <Link
        to="/items/$itemId"
        params={{ itemId: item._id }}
        style={{ textDecoration: 'none', color: 'inherit' }}>
        <Card padding="xs" radius="md" withBorder>
            <CardSection style={{ position: 'relative' }}>
                <AspectRatio ratio={4 / 5}>
                    <Image src={imageUrl} radius="md" fit="cover" />
                </AspectRatio>
                <ActionIcon
                    variant="white"
                    color="gray"
                    radius="xl"
                    size="md"
                    pos="absolute"
                    bottom={8}
                    right={8}
                    aria-label="Favori"
                    onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        void doLike({ itemId })
                    }}
                >
                    <IconHeart size={16} fill={likeValue ? "red" : "none"} color={likeValue ? "red" : "currentColor"} />
                </ActionIcon>
            </CardSection>
            <CardSection inheritPadding pt="xs">
                <Stack gap={2}>
                    <Text size="sm" fw={500} lineClamp={1}>{item.title}</Text>
                    {subtitle && <Text size="xs" c="dimmed" lineClamp={1}>{subtitle}</Text>}
                    <Text size="sm" fw={700}>{item.price}€</Text>
                </Stack>
            </CardSection>
        </Card>
    </Link>
}
