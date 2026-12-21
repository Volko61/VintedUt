import { convexQuery } from '@convex-dev/react-query'
import { Card, CardSection, Image, Stack, Text } from '@mantine/core'
import { useSuspenseQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { api } from '../../convex/_generated/api'
import { Id } from '../../convex/_generated/dataModel'
import { useMutation } from 'convex/react'
import { IconHeart } from '@tabler/icons-react'

export default function ItemCard({ itemId }: { itemId: Id<"items"> }) {
    const { data: item } = useSuspenseQuery(convexQuery(api.items.read, { id: itemId }))
    if (item == null) throw Error(`Cannot find the item ${itemId}`)
    const { data: likeValue } = useSuspenseQuery(
        convexQuery(api.items.getLikeValue, { itemId }),
    );

    const doLike = useMutation(api.items.like);

    const { data: imageUrl } = useSuspenseQuery(convexQuery(api.files.get, { fileId: item.imageIds[0] }))
    return <Link
        to="/items/$itemId"
        params={{ itemId: item._id }} >
        <Card orientation="vertical" >
            <CardSection  style={{ position: 'relative' }} >
                <Image height={200} src={imageUrl}/>
                <div style={{ position: 'absolute', bottom: 8, right: 8, backgroundColor: 'red', width: 30, height: 30, borderRadius: '50%',  cursor: 'pointer', zIndex: 1 }}>
                    <IconHeart
                    onClick={() => doLike({ itemId })}
                    fill={likeValue ? "red" : ""}
                />
                </div>
                
            </CardSection>
            <CardSection inheritPadding>
                <Stack gap={0}>
                    <Text className="no-underline">{item.title}</Text>
                    <Text>{item.size && `${item.size} - `}{item.state && `${item.state} - `}{item.price}€</Text>
                </Stack>
            </CardSection>
        </Card>
    </Link>
}
