export type Locale = "en" | "fr";

/** Turns a pathname into the same page in the other language. */
export function otherLocalePath(pathname: string, locale: Locale) {
  if (locale === "en") return pathname === "/" ? "/fr" : `/fr${pathname}`;
  return pathname.replace(/^\/fr/, "") || "/";
}

export function homePath(locale: Locale) {
  return locale === "en" ? "/" : "/fr";
}
