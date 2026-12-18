import { useEffect, useState } from "react";

function parseHash(): string {
  const raw = window.location.hash.replace(/^#\/?/, "").trim();
  return raw === "" ? "inicio" : raw;
}

/** Router mínimo basado en el hash de la URL (#/sistemas, #/sistema/cardiovascular…). */
export function useHashRoute(): string {
  const [route, setRoute] = useState<string>(() => parseHash());

  useEffect(() => {
    const onChange = () => setRoute(parseHash());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return route;
}

export function go(path: string): void {
  window.location.hash = "/" + path.replace(/^\/+/, "");
}
