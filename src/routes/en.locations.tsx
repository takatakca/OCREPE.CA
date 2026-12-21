import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/en/locations")({
  beforeLoad: () => {
    throw redirect({ to: "/locations", statusCode: 308, replace: true });
  },
});
