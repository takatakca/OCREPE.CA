import { useEffect, useState } from "react";
import { routeFromPath } from "./i18n";

export type Route = "/" | "/menu" | "/emplacements" | "/commander" | "/mentions-legales";

export function parsePathname(pathname: string): Route {
  return routeFromPath(pathname);
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() =>
    typeof window === "undefined" ? "/" : parsePathname(window.location.pathname)
  );
  useEffect(() => {
    const on = () => setRoute(parsePathname(window.location.pathname));
    window.addEventListener("popstate", on);
    return () => window.removeEventListener("popstate", on);
  }, []);
  return route;
}
