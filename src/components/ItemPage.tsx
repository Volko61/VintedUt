import { convexQuery } from '@convex-dev/react-query';
import { Carousel } from '@mantine/carousel';
import { ActionIcon, Avatar, Button, Group, Modal, NumberInput, Rating, Stack, Text, Title } from '@mantine/core';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Link, useNavigate } from '@tanstack/react-router';
import { api } from '../../convex/_generated/api';
import { Id } from '../../convex/_generated/dataModel';
import ImageConvex from './ImageConvex';
import { IconHeart } from '@tabler/icons-react';
import { useMutation } from 'convex/react';
import { useState } from 'react';
import { STATE_LABELS } from '../constants';

function ItemPage({ itemId }: { itemId: Id<"items"> }) {
    const { data: item } = useSuspenseQuery(
        convexQuery(api.items.read, { id: itemId }),
    );

    const { data: likeValue } = useSuspenseQuery(
        convexQuery(api.items.getLikeValue, { itemId }),
    );

    const doLike = useMutation(api.items.like);
    const createConversation = useMutation(api.conversations.createConversation);
    const navigate = useNavigate();
    const [offerOpen, setOfferOpen] = useState(false);
    const [offerPrice, setOfferPrice] = useState<number>(item?.price ?? 0);

    if (!item) throw new Error(`Item ${itemId} not found`)

    const { data: seller } = useSuspenseQuery(
        convexQuery(api.users.read, { id: item.authorId }),
    );
    if (!seller) throw new Error(`Seller ${item.authorId} not found`)
    const { data: averageEval } = useSuspenseQuery(
        convexQuery(api.users.getEvalAverageAboutUser, { userId: item.authorId }),
    );
    return (
        <Stack gap="lg">
            <Group align="flex-start" gap="xl" wrap="wrap">
                <div style={{ position: 'relative', flex: '1 1 320px', maxWidth: 480 }}>
                    <Carousel withIndicators height={360}>
                        {item.imageIds.map((imageId) =>
                            <Carousel.Slide key={imageId}>
                                <ImageConvex imageId={imageId} h={360} fit="cover" radius="md" />
                            </Carousel.Slide>
                        )}
                    </Carousel>
                    <ActionIcon
                        variant="white"
                        color="gray"
                        radius="xl"
                        size="lg"
                        pos="absolute"
                        bottom={40}
                        right={12}
                        aria-label="Favori"
                        onClick={() => void doLike({ itemId })}
                    >
                        <IconHeart size={20} fill={likeValue ? "red" : "none"} color={likeValue ? "red" : "currentColor"} />
                    </ActionIcon>
                </div>

                <Stack gap="sm" style={{ flex: '1 1 300px' }}>
                    <div>
                        <Title order={2}>{item.title}</Title>
                        <Text fw={700} size="xl" mt={4}>{item.price}€</Text>
                    </div>

                    {item.description && (
                        <div>
                            <Text fw={600} size="sm">Description</Text>
                            <Text c="dimmed">{item.description}</Text>
                        </div>
                    )}

                    <Stack gap={4}>
                        {item.size && (
                            <Group gap="xs">
                                <Text fw={600} size="sm">Taille</Text>
                                <Text size="sm">{item.size}</Text>
                            </Group>
                        )}
                        {item.state && (
                            <Group gap="xs">
                                <Text fw={600} size="sm">État</Text>
                                <Text size="sm">{STATE_LABELS[item.state] ?? item.state}</Text>
                            </Group>
                        )}
                        {item.colors && item.colors.length > 0 && (
                            <Group gap="xs">
                                <Text fw={600} size="sm">Couleur</Text>
                                {item.colors.map((color) => (
                                    <div
                                        key={color}
                                        title={color}
                                        style={{
                                            background: color === 'multicolor'
                                                ? 'conic-gradient(red, yellow, lime, cyan, blue, magenta, red)'
                                                : color,
                                            height: 24,
                                            width: 24,
                                            borderRadius: '50%',
                                            border: '1px solid var(--mantine-color-default-border)',
                                        }}
                                    />
                                ))}
                            </Group>
                        )}
                    </Stack>

                    <Link
                        to="/user/$userId"
                        params={{ userId: seller._id }}
                        style={{ textDecoration: 'none', color: 'inherit' }}
                    >
                        <Group>
                            <Avatar src={seller.image} radius="xl" />
                            <Stack gap={0}>
                                <Text fw={600}>{seller.name}</Text>
                                <Group gap="xs">
                                    <Rating value={averageEval.average} readOnly size="sm" />
                                    <Text size="xs" c="dimmed">{averageEval.numberOfReviews} avis</Text>
                                </Group>
                            </Stack>
                        </Group>
                    </Link>

                    <Group grow mt="sm">
                        <Button
                            variant="light"
                            onClick={() => {
                                void (async () => {
                                    const conversationId = await createConversation({ content: "hi", itemId });
                                    await navigate({
                                        to: '/messages/$conversationId',
                                        params: { conversationId },
                                    });
                                })();
                            }}
                        >
                            Message
                        </Button>
                        <Button onClick={() => setOfferOpen(true)}>Faire une offre</Button>
                    </Group>
                </Stack>
            </Group>

            <Modal
                opened={offerOpen}
                onClose={() => setOfferOpen(false)}
                title="Faire une offre"
                centered
            >
                <Stack>
                    <Text size="sm" c="dimmed">
                        {item.title} — {item.price}€
                    </Text>
                    <NumberInput
                        label="Nouveau prix"
                        min={0}
                        decimalScale={2}
                        value={offerPrice}
                        onChange={(value) => setOfferPrice(Number(value) || 0)}
                    />
                    <Group grow>
                        <Button variant="default" onClick={() => setOfferOpen(false)}>
                            Refuser
                        </Button>
                        <Button
                            onClick={() => {
                                void (async () => {
                                    const conversationId = await createConversation({
                                        content: `Faire une offre : ${offerPrice}€`,
                                        itemId,
                                    });
                                    setOfferOpen(false);
                                    await navigate({
                                        to: '/messages/$conversationId',
                                        params: { conversationId },
                                    });
                                })();
                            }}
                        >
                            Valider
                        </Button>
                    </Group>
                </Stack>
            </Modal>
        </Stack>
    )
}

export default ItemPage