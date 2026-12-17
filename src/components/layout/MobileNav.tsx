"use client";

import Link from "next/link";
import { useEffect, useRef, type RefObject } from "react";
import { BookButton } from "@/components/ui/BookButton";
import type { MobileMenu } from "@/content/navigation";
import { site } from "@/content/site";
import { trapTab } from "@/lib/focus";
import type { Locale } from "@/lib/i18n";
import { LanguageLink } from "./LanguageLink";
import { useSite } from "./SiteProvider";

type Props = { locale: Locale; menu: MobileMenu; burger: RefObject<HTMLButtonElement | null> };

export function MobileNav({ locale, menu, burger }: Props) {
  const text = site[locale];
  const { menuOpen, closeMenu } = useSite();
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const focus = window.setTimeout(
      () => nav.current?.querySelector<HTMLElement>("summary,a")?.focus(),
      50,
    );
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      closeMenu();
      burger.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focus);
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, closeMenu, burger]);

  return (
    <nav
      ref={nav}
      className={menuOpen ? "mnav open" : "mnav"}
      id="mnav"
      aria-label="Menu"
      aria-hidden={!menuOpen}
      onKeyDown={trapTab}
    >
      <button
        className="x"
        type="button"
        aria-label={text.close}
        onClick={() => {
          closeMenu();
          burger.current?.focus();
        }}
      >
        ×
      </button>
      {menu.groups.map((group) => (
        // A shared name keeps only one group open at a time.
        <details className="ma" name="mnav" key={group.heading}>
          <summary>
            {group.heading}
            <span className="ma-t">{group.tagline}</span>
          </summary>
          <div className="ma-l">
            {group.links.map((link) => (
              <Link href={link.href} key={link.label} onClick={closeMenu}>
                {link.label}
              </Link>
            ))}
          </div>
        </details>
      ))}
      <div className="mconv">
        {menu.offers.map((offer) => (
          <Link href={offer.href} key={offer.label} onClick={closeMenu}>
            <span>{offer.label}</span>
            <small>{offer.note}</small>
          </Link>
        ))}
      </div>
      <div className="sub">
        {menu.more.map((link) => (
          <Link href={link.href} key={link.label} onClick={closeMenu}>
            {link.label}
          </Link>
        ))}
        <LanguageLink locale={locale} onNavigate={closeMenu}>
          {text.otherLanguage.long}
        </LanguageLink>
      </div>
      <BookButton>{text.book}</BookButton>
    </nav>
  );
}
