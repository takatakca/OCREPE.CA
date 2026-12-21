import { Link } from "@tanstack/react-router";
import {
  LOCATIONS_PAGE_LANGUAGES,
  LOCATIONS_PAGE_PATHS,
  useLocationsPageLanguage,
} from "@/lib/brand/locations-page-language";
import { usePPP } from "@/context/ppp-store";
import { LANGUAGE_CONFIG, LANGUAGES } from "@/i18n/types";
import { track } from "@/lib/analytics";

type Variant = "compact" | "menu" | "popup";

/**
 * The single EN / FR / ES control. Changing language only writes the language
 * field of the O'Crêpe session — cart, store, mode and searches are untouched.
 */
export function LanguageSwitcher({
  variant = "compact",
  className = "",
}: {
  variant?: Variant;
  className?: string;
}) {
  const { lang, setLang, tr } = usePPP();
  const locale = useLocationsPageLanguage();

  const choose = (next: (typeof LANGUAGES)[number]["code"]) => {
    if (next === lang) return;
    track("language_changed", { lang: next });
    setLang(next);
  };

  if (locale && variant !== "popup") {
    const menu = variant === "menu";
    return (
      <div
        role="group"
        aria-label={tr("common.language")}
        className={
          menu
            ? `grid grid-cols-2 gap-2 ${className}`
            : `inline-flex border border-border ${className}`
        }
      >
        {LOCATIONS_PAGE_LANGUAGES.map((language) => {
          const { htmlLang, label, shortLabel } = LANGUAGE_CONFIG[language];
          const active = language === locale;
          return (
            <Link
              key={language}
              to={LOCATIONS_PAGE_PATHS[language]}
              lang={htmlLang}
              hrefLang={htmlLang}
              aria-current={active ? "page" : undefined}
              className={`focus-ppp text-xs font-bold uppercase ${menu ? "border px-3 py-3 text-center" : "px-2 py-0.5"} ${
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {menu ? label : shortLabel}
            </Link>
          );
        })}
      </div>
    );
  }

  if (variant === "menu") {
    return (
      <div className={className}>
        <p className="text-[0.6rem] font-bold uppercase tracking-[0.3em] text-muted-foreground">
          {tr("common.language")}
        </p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              onClick={() => choose(l.code)}
              aria-pressed={l.code === lang}
              lang={l.htmlLang}
              className={`press-tap border py-3 text-xs font-bold uppercase tracking-widest focus-ppp ${
                l.code === lang
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const popup = variant === "popup";

  return (
    <div
      role="group"
      aria-label={tr("common.language")}
      className={`inline-flex items-center border border-border ${className}`}
    >
      {LANGUAGES.map((l) => (
        <button
          key={l.code}
          onClick={() => choose(l.code)}
          aria-pressed={l.code === lang}
          lang={l.htmlLang}
          className={`focus-ppp ${popup ? "px-3 py-1.5 text-[0.7rem]" : "px-2 py-0.5 text-[0.65rem]"} font-bold uppercase tracking-[0.2em] transition-colors ${
            l.code === lang
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {l.shortLabel}
        </button>
      ))}
    </div>
  );
}
