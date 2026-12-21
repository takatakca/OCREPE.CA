import { createFileRoute } from "@tanstack/react-router";
import { LocationsPage } from "@/components/locations/locations-page";
import { locationsPageHead } from "@/lib/brand/locations-page-language";

export const Route = createFileRoute("/emplacements")({
  head: () => locationsPageHead("fr"),
  component: () => <LocationsPage language="fr" />,
});
