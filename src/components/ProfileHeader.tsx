import { Group, Rating, Stack, Text } from "@mantine/core";

import { UserAvatar } from "./UserAvatar";

type ProfileHeaderProps = {
  name?: string | null;
  image?: string | null;
  average?: number;
  numberOfReviews?: number;
  subtitle?: string;
};

/** Shared profile header: avatar, pseudo, rating and location subtitle. */
export function ProfileHeader({
  name,
  image,
  average = 0,
  numberOfReviews = 0,
  subtitle = "Localisation ? on est tous de l'UTC",
}: ProfileHeaderProps) {
  return (
    <Group gap="md">
      <UserAvatar image={image} radius="xl" size="lg" />
      <Stack gap={2}>
        <Text fw={600} size="lg">
          {name ?? "Anonyme"}
        </Text>
        <Group gap="xs">
          <Rating value={average} readOnly size="sm" />
          <Text size="xs" c="dimmed">
            {numberOfReviews} évaluation{numberOfReviews === 1 ? "" : "s"}
          </Text>
        </Group>
        <Text size="xs" c="dimmed">
          {subtitle}
        </Text>
      </Stack>
    </Group>
  );
}
