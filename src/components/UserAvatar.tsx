import { Avatar, type AvatarProps } from "@mantine/core";
import { useQuery } from "convex/react";

import { api } from "../../convex/_generated/api";
import type { Id } from "../../convex/_generated/dataModel";

type UserAvatarProps = Omit<AvatarProps, "src"> & {
  image?: string | null;
};

/** Avatar that resolves a Convex storage id into a usable image URL. */
export function UserAvatar({ image, ...others }: UserAvatarProps) {
  const src = useQuery(
    api.files.get,
    image ? { fileId: image as Id<"_storage"> } : "skip",
  );

  return <Avatar {...others} src={src ?? undefined} />;
}
