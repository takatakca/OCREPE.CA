import { localizedPublicHead } from "@/lib/brand/ocrepe-public-metadata";
import { currentBrand, currentIsPreview } from "@/lib/brand/current";
import { createFileRoute } from "@tanstack/react-router";
import { LocationsPage } from "@/components/locations/locations-page";
import { locationsPageHead } from "@/lib/brand/locations-page-language";

export const Route = createFileRoute("/en/locations")({
  head: () => {
    const existing = locationsPageHead("en");
    if (currentBrand().id !== "ocrepe") return existing;
    const localized = localizedPublicHead("en", "locations", currentIsPreview());
    return { ...existing, meta: [...(existing.meta ?? []), ...localized.meta] };
  },
  component: () => <LocationsPage language="en" />,
});
