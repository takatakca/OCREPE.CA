import { useEffect, useState } from "react";

export type Route = "/" | "/menu" | "/emplacements" | "/commander" | "/mentions-legales";
const ROUTES: readonly Route[] = ["/", "/menu", "/emplacements", "/commander", "/mentions-legales"];

export function parseHash(hash: string): Route {
  const path = hash.replace(/^#/, "") || "/";
  return (ROUTES as readonly string[]).includes(path) ? (path as Route) : "/";
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => (typeof window === "undefined" ? "/" : parseHash(window.location.hash)));
  useEffect(() => {
    const on = () => {
      setRoute(parseHash(window.location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}
