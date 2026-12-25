import { createFileRoute, Navigate } from "@tanstack/react-router";

import { DEFAULT_SEARCH } from "../constants";

export const Route = createFileRoute("/")({
  component: IndexRedirect,
});

function IndexRedirect() {
  return <Navigate to="/search" search={DEFAULT_SEARCH} replace />;
}

