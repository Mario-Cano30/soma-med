const BASE = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

/** Antepone la base de despliegue (útil en GitHub Pages con /soma-med/). */
export function asset(path: string): string {
  if (BASE !== "/" && path.startsWith(BASE)) return path;
  if (
    /^(https?:)?\/\//.test(path) ||
    path.startsWith("data:") ||
    path.startsWith("blob:")
  ) {
    return path;
  }
  return BASE + path.replace(/^\/+/, "");
}
