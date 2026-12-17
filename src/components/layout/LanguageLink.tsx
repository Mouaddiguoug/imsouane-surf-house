"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { otherLocalePath, type Locale } from "@/lib/i18n";

type Props = { locale: Locale; className?: string; onNavigate?: () => void; children: ReactNode };

/** Same page in the other language, keeping the current #section. */
export function LanguageLink({ locale, className, onNavigate, children }: Props) {
  const href = otherLocalePath(usePathname(), locale);
  const other = locale === "en" ? "fr" : "en";
  return (
    // The two languages have separate root layouts, so this is always a full page load.
    <a
      className={className}
      href={href}
      hrefLang={other}
      lang={other}
      onClick={(event) => {
        onNavigate?.();
        if (window.location.hash) {
          event.preventDefault();
          window.location.href = href + window.location.hash;
        }
      }}
    >
      {children}
    </a>
  );
}
