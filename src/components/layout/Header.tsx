"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BookButton } from "@/components/ui/BookButton";
import { navigation } from "@/content/navigation";
import { site } from "@/content/site";
import { homePath, type Locale } from "@/lib/i18n";
import { LanguageLink } from "./LanguageLink";
import { MegaMenu } from "./MegaMenu";
import { MobileNav } from "./MobileNav";
import { useSite } from "./SiteProvider";

export function Header({ locale }: { locale: Locale }) {
  const text = site[locale];
  const home = homePath(locale);
  const isHome = usePathname() === home;
  const menu = navigation[locale][isHome ? "home" : "inner"];
  const { menuOpen, openMenu } = useSite();
  const header = useRef<HTMLElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      <header ref={header} className={scrolled ? "hd sc" : "hd"}>
        <div className="in">
          <Link className="logo" href={home} aria-label="Imsouane Surf House">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/logo.svg" alt="Imsouane Surf House" />
          </Link>
          <MegaMenu groups={menu.mega} label={text.navLabel} compact={!isHome} header={header} />
          <div className="util">
            <LanguageLink className="fr" locale={locale}>
              {text.otherLanguage.short}
            </LanguageLink>
            <Link className="ab" href={text.alreadyBooked.href}>
              {text.alreadyBooked.label}
            </Link>
            <BookButton>{text.book}</BookButton>
            <LanguageLink className="mlang" locale={locale}>
              {text.otherLanguage.short}
            </LanguageLink>
            <button
              ref={burger}
              className="burger"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mnav"
              onClick={openMenu}
            >
              Menu
            </button>
          </div>
        </div>
      </header>
      <MobileNav locale={locale} menu={menu.mobile} burger={burger} />
    </>
  );
}
