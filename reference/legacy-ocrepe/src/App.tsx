import { Layout } from "./components/Layout";
import { currentLocale, type Locale } from "./lib/i18n";
import { useRoute } from "./lib/router";
import { Home } from "./pages/Home";
import { Legal } from "./pages/Legal";
import { Locations } from "./pages/Locations";
import { MenuPage } from "./pages/MenuPage";
import { Order } from "./pages/Order";

export function App({
  initialRoute,
  initialLocale
}: {
  initialRoute?: ReturnType<typeof useRoute>;
  initialLocale?: Locale;
} = {}) {
  const live = useRoute();
  const route = initialRoute ?? live;
  const locale = initialLocale ?? currentLocale();

  return (
    <Layout route={route} locale={locale}>
      {route === "/" && <Home locale={locale} />}
      {route === "/menu" && <MenuPage locale={locale} />}
      {route === "/emplacements" && <Locations locale={locale} />}
      {route === "/commander" && <Order locale={locale} />}
      {route === "/mentions-legales" && <Legal locale={locale} />}
    </Layout>
  );
}
