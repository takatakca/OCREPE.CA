import { Layout } from "./components/Layout";
import { useRoute } from "./lib/router";
import { Home } from "./pages/Home";
import { Legal } from "./pages/Legal";
import { Locations } from "./pages/Locations";
import { MenuPage } from "./pages/MenuPage";
import { Order } from "./pages/Order";

export function App({ initialRoute }: { initialRoute?: ReturnType<typeof useRoute> } = {}) {
  const live = useRoute();
  const route = initialRoute ?? live;
  return (
    <Layout route={route}>
      {route === "/" && <Home />}
      {route === "/menu" && <MenuPage />}
      {route === "/emplacements" && <Locations />}
      {route === "/commander" && <Order />}
      {route === "/mentions-legales" && <Legal />}
    </Layout>
  );
}
