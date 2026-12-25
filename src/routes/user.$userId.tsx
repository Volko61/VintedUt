import ItemCard from '@/components/ItemCard';
import { convexQuery } from '@convex-dev/react-query';
import { Container, SimpleGrid, Stack, Tabs } from '@mantine/core';
import { useSuspenseQuery } from '@tanstack/react-query';
import { createFileRoute } from '@tanstack/react-router';
import { usePaginatedQuery, useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { Id } from '../../convex/_generated/dataModel';
import EvalCard from '@/components/EvalCard';
import { ProfileHeader } from '@/components/ProfileHeader';

export const Route = createFileRoute('/user/$userId')({
  component: RouteComponent,
})

function RouteComponent() {
  const { userId: userIdRaw } = Route.useParams();
  const userId = userIdRaw as Id<"users">;
  const { data: user } = useSuspenseQuery(convexQuery(api.users.read, { id: userId }))
  if (user == null) throw Error("Cannot find the seller")
  const avatarUrl = useQuery(
    api.files.get,
    user.image ? { fileId: user.image as Id<"_storage"> } : "skip",
  )
  const { data: averageEval } = useSuspenseQuery(
    convexQuery(api.users.getEvalAverageAboutUser, { userId }),
  );
  const { data: evals } = useSuspenseQuery(
    convexQuery(api.users.getEvalsAboutUser, { userId }),
  );
  const { results: items } = usePaginatedQuery(
    api.items.listOfUser,
    { userId },
    { initialNumItems: 10 },
  )
  return <Container size="lg">
    <ProfileHeader
      name={user.name}
      image={avatarUrl}
      average={averageEval.average}
      numberOfReviews={averageEval.numberOfReviews}
    />
    <Tabs defaultValue="items" mt="lg">
      <Tabs.List>
        <Tabs.Tab value="items">
          Annonces
        </Tabs.Tab>
        <Tabs.Tab value="evaluations">
          Évaluations
        </Tabs.Tab>
      </Tabs.List>

      <Tabs.Panel value="items" pt="md">
        <SimpleGrid cols={{ base: 2, sm: 3, md: 4 }} spacing="sm">
          {items.map((item) => {
            return <ItemCard key={item._id} itemId={item._id} />
          })}
        </SimpleGrid>
      </Tabs.Panel>

      <Tabs.Panel value="evaluations" pt="md">
        <Stack gap="sm">
          {evals.map((evaluation) => {
            return <EvalCard key={evaluation._id} evalId={evaluation._id} />
          })}
        </Stack>
      </Tabs.Panel>
    </Tabs>
  </Container>
}
