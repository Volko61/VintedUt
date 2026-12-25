import { createFileRoute } from "@tanstack/react-router";
import { Button, Card, Stack, TextInput, Title } from "@mantine/core";
import { useForm } from "@mantine/form";
import { notifications } from "@mantine/notifications";
import { useMutation, useQuery } from "convex/react";

import { api } from "../../convex/_generated/api";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const me = useQuery(api.users.me, {});
  const updateMe = useMutation(api.users.updateMe);

  const form = useForm({
    mode: "uncontrolled",
    initialValues: { name: "" },
  });

  if (me === undefined) return null;

  return (
    <Stack gap="md" maw={640} mx="auto" w="100%">
      <Title order={2}>Paramètres</Title>
      <Card withBorder padding="md" radius="md">
        <form
          onSubmit={form.onSubmit(async (values) => {
            await updateMe({ name: values.name.trim() || undefined });
            notifications.show({ color: "green", message: "Profil mis à jour" });
          })}
        >
          <Stack gap="sm">
            <TextInput
              label="Pseudo"
              placeholder="Ton pseudo"
              key={form.key("name")}
              defaultValue={me.name ?? ""}
              {...form.getInputProps("name")}
            />
            <Button type="submit">Enregistrer</Button>
          </Stack>
        </form>
      </Card>
    </Stack>
  );
}
