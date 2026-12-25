import { AppShell, Center, Stack, Text, Title } from "@mantine/core";
import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { Authenticated, Unauthenticated } from "convex/react";
import { useTranslation } from "react-i18next";

import { BottomNav } from "../components/BottomNav";
import { Header } from "../components/Header";
import { SignInForm } from "../components/SignInForm";
import { DEFAULT_SEARCH } from "../constants";

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFound,
});

function RootLayout() {
  return (
    <AppShell
      header={{ height: 60 }}
      footer={{ height: "calc(4rem + env(safe-area-inset-bottom, 0px))" }}
      padding="md"
      styles={{
        header: {
          borderBottom: "1px solid var(--mantine-color-default-border)",
        },
        footer: {
          borderTop: "1px solid var(--mantine-color-default-border)",
        },
      }}
    >
      <Authenticated>
        <AppShell.Header>
          <Header />
        </AppShell.Header>

        <AppShell.Main>
          <Outlet />
        </AppShell.Main>

        <AppShell.Footer hiddenFrom="sm">
          <BottomNav />
        </AppShell.Footer>
      </Authenticated>

      <Unauthenticated>
        <SignInForm />
      </Unauthenticated>
    </AppShell>
  );
}

function NotFound() {
  const { t } = useTranslation();

  return (
    <Center mih="60vh">
      <Stack align="center" gap="xs">
        <Title order={2}>{t("notFound.title")}</Title>
        <Text c="dimmed">{t("notFound.description")}</Text>
        <Link
          to="/search"
          search={DEFAULT_SEARCH}
          style={{ color: "var(--mantine-primary-color-filled)" }}
        >
          {t("notFound.back")}
        </Link>
      </Stack>
    </Center>
  );
}
