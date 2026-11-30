/** Normalises a pathname for comparison under `trailingSlash: true`. */
export function normalisePath(pathname: string): string {
  if (!pathname) return "/";
  const clean = pathname.split("?")[0].split("#")[0];
  if (clean === "/") return "/";
  return clean.replace(/\/+$/, "");
}
