import { describe, expect, it } from "vitest";
import { LOCATIONS_PAGE_PATHS, locationsPageAlternates } from "./locations-page-language";

describe("localized location SEO", () => {
  it("publishes distinct French and English paths with a French default", () => {
    expect(LOCATIONS_PAGE_PATHS).toEqual({ fr: "/emplacements", en: "/en/locations" });
    expect(locationsPageAlternates("https://ocrepe.ca")).toEqual([
      { hrefLang: "fr-CA", href: "https://ocrepe.ca/emplacements" },
      { hrefLang: "en-CA", href: "https://ocrepe.ca/en/locations" },
      { hrefLang: "x-default", href: "https://ocrepe.ca/emplacements" },
    ]);
  });

  it("keeps alternate links on the supplied origin", () => {
    const origin = "https://example.test";
    const alternates = locationsPageAlternates(origin);
    expect(alternates.every(({ href }) => new URL(href).origin === origin)).toBe(true);
  });
});
