import { createFileRoute } from "@tanstack/react-router";
import { Stack, Title } from "@mantine/core";
import { useTranslation } from "react-i18next";

import SellForm from "@/components/SellForm";

export const Route = createFileRoute("/sell")({
  component: SellPage,
});

function SellPage() {
  const { t } = useTranslation();

  return (
    <Stack maw={720} mx="auto" w="100%">
      <Title order={2}>{t("pages.sell.title")}</Title>
      <SellForm />
    </Stack>
  );
}

