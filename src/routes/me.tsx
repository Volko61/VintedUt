import { createFileRoute, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { LanguagePicker } from "@/components/LanguagePicker";
import { ThemePicker } from "@/components/ThemePicker";
import { useAuthActions } from "@convex-dev/auth/react";
import { Button, Card, Group, Modal, Stack, Text } from "@mantine/core";
import { IconBell, IconChevronRight, IconHeart, IconLogout, IconSettings, IconTrash, IconUser } from "@tabler/icons-react";
import { useMutation } from "convex/react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { convexQuery } from "@convex-dev/react-query";
import { useState, type ReactNode } from "react";

import { ProfileHeader } from "../components/ProfileHeader";
import { api } from "../../convex/_generated/api";

export const Route = createFileRoute("/me")({
  component: MePage,
});

function MenuLink({ to, icon, label, params }: { to: string; icon: ReactNode; label: string; params?: Record<string, string> }) {
  return (
    <Link
      to={to}
      params={params}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <Group justify="space-between" py={6}>
        <Group gap="sm">
          {icon}
          <Text fw={500}>{label}</Text>
        </Group>
        <IconChevronRight size={18} color="var(--mantine-color-dimmed)" />
      </Group>
    </Link>
  );
}

function MePage() {
  const { t } = useTranslation();
  const { data: me } = useSuspenseQuery(convexQuery(api.users.me, {}));
  const { data: averageEval } = useSuspenseQuery(
    convexQuery(api.users.getEvalAverageAboutUser, { userId: me._id }),
  );
  const { signOut } = useAuthActions();
  const deleteMe = useMutation(api.users.deleteMe);
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <Stack gap="md" maw={640} mx="auto" w="100%">
      <ProfileHeader
        name={me.name}
        image={me.image}
        average={averageEval.average}
        numberOfReviews={averageEval.numberOfReviews}
      />

      <Card withBorder padding="md" radius="md">
        <Stack gap="xs">
          <MenuLink
            to="/user/$userId"
            params={{ userId: me._id }}
            icon={<IconUser size={20} />}
            label={t("pages.me.myProfile")}
          />
          <MenuLink to="/favorites" icon={<IconHeart size={20} />} label={t("nav.favorites")} />
          <MenuLink to="/notifications" icon={<IconBell size={20} />} label={t("nav.notifications")} />
          <MenuLink to="/settings" icon={<IconSettings size={20} />} label="Paramètres" />
        </Stack>
      </Card>

      <Card withBorder padding="md" radius="md">
        <Stack gap="xs">
          <LanguagePicker />
          <ThemePicker />
        </Stack>
      </Card>

      <Button
        variant="light"
        leftSection={<IconLogout size={22} />}
        onClick={() => void signOut()}
      >
        {t("nav.signOut")}
      </Button>
      <Button
        variant="light"
        color="red"
        leftSection={<IconTrash size={22} />}
        onClick={() => setConfirmDelete(true)}
      >
        Supprimer mon compte
      </Button>

      <Modal
        opened={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        title="Supprimer mon compte"
        centered
      >
        <Stack>
          <Text size="sm">
            La suppression du compte conduit à la perte de mes données
            (annonces, messages) et est égale à un agent sur pay-UTC.
          </Text>
          <Stack gap="xs">
            <Button variant="default" onClick={() => setConfirmDelete(false)}>
              Annuler
            </Button>
            <Button
              color="red"
              onClick={() => {
                void deleteMe({});
                setConfirmDelete(false);
              }}
            >
              Supprimer
            </Button>
          </Stack>
        </Stack>
      </Modal>
    </Stack>
  );
}
