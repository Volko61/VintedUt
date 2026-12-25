import { ActionIcon, Avatar, Box, Group, Text } from "@mantine/core";
import { IconBell, IconHeart, IconMessage } from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { DEFAULT_SEARCH } from "../constants";
import ItemSearchInput from "./ItemSearchInput";

const linkStyle = { textDecoration: "none", color: "inherit" };

/** Top bar: logo, search and desktop quick links. */
export function Header() {
  const { t } = useTranslation();

  return (
    <Group h="100%" px="md" gap="lg" wrap="nowrap">
      <Link to="/search" search={DEFAULT_SEARCH} style={linkStyle}>
        <Text fw={700} size="lg">
          {t("app.title")}
        </Text>
      </Link>

      <Box visibleFrom="sm">
        <Link to="/search" search={DEFAULT_SEARCH} style={linkStyle}>
          <Text fw={500}>{t("nav.search")}</Text>
        </Link>
      </Box>

      <ItemSearchInput />

      <Box visibleFrom="sm">
        <Link to="/favorites" aria-label={t("nav.favorites")} style={linkStyle}>
          <ActionIcon variant="subtle" color="gray" size="lg">
            <IconHeart size={22} />
          </ActionIcon>
        </Link>
      </Box>

      <Box visibleFrom="sm">
        <Link to="/notifications" aria-label={t("nav.notifications")} style={linkStyle}>
          <ActionIcon variant="subtle" color="gray" size="lg">
            <IconBell size={22} />
          </ActionIcon>
        </Link>
      </Box>

      <Box visibleFrom="sm">
        <Link to="/messages" aria-label={t("nav.messages")} style={linkStyle}>
          <ActionIcon variant="subtle" color="gray" size="lg">
            <IconMessage size={22} />
          </ActionIcon>
        </Link>
      </Box>

      <Box visibleFrom="sm">
        <Link to="/me" aria-label={t("nav.me")} style={linkStyle}>
          <Avatar radius="xl" size={36} />
        </Link>
      </Box>
    </Group>
  );
}
