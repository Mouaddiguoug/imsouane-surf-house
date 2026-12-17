"use client";

import { usePathname } from "next/navigation";
import { otherLocalePath, type Locale } from "@/lib/i18n";

/** React moves this <link> to <head>. */
export function AlternateLink({ locale }: { locale: Locale }) {
  const other = locale === "en" ? "fr" : "en";
  return <link rel="alternate" hrefLang={other} href={otherLocalePath(usePathname(), locale)} />;
}
