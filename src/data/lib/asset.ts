const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Resolve public assets under Astro's deployment base. */
export function asset(path: string): string {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(path)) return path;
  return base + "/" + path.replace(/^\//, "");
}
