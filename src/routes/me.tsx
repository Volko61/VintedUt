import { createFileRoute, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { LanguagePicker } from "@/components/LanguagePicker";
import { ThemePicker } from "@/components/ThemePicker";
import { useAuthActions } from "@convex-dev/auth/react";
import { Button, Card, Modal, Stack, Text } from "@mantine/core";
import { IconLogout, IconTrash } from "@tabler/icons-react";
import { useMutation } from "convex/react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { convexQuery } from "@convex-dev/react-query";
import { useState } from "react";

import { ProfileHeader } from "../components/ProfileHeader";
import { api } from "../../convex/_generated/api";

export const Route = createFileRoute("/me")({
  component: MePage,
});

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
          <Link
            to="/user/$userId"
            params={{ userId: me._id }}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <Text fw={500}>{t("pages.me.myProfile")}</Text>
          </Link>
          <Link
            to="/orders"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <Text fw={500}>Mes commandes</Text>
          </Link>
          <Link
            to="/wallet"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <Text fw={500}>Porte-monnaie</Text>
          </Link>
          <Link
            to="/settings"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <Text fw={500}>Paramètres</Text>
          </Link>
          <LanguagePicker />
          <ThemePicker />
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
        </Stack>
      </Card>

      <Modal
        opened={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        title="Supprimer mon compte"
        centered
      >
        <Stack>
          <Text size="sm">
            La suppression du compte conduit à la perte de mes données
            (porte-monnaie, annonces, messages) et est égale à un agent sur
            pay-UTC.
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
