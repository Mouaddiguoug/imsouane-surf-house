import type { ReactNode } from "react";
import { RevealOnScroll } from "@/components/behaviors/RevealOnScroll";
import { SnapScroll } from "@/components/behaviors/SnapScroll";
import { cormorant, inter } from "@/lib/fonts";
import type { Locale } from "@/lib/i18n";
import { AlternateLink } from "./AlternateLink";
import { BookingDialog } from "./BookingDialog";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { SiteProvider } from "./SiteProvider";

/** The document around every page. Each language has its own root layout so <html lang> is right. */
export function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html
      lang={locale}
      className={`${cormorant.variable} ${inter.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      {/* eslint-disable-next-line @next/next/no-head-element -- App Router root layout */}
      <head>
        {/* Content is only hidden for the reveal animation when scripts can run. */}
        <script
          dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }}
        />
      </head>
      <body>
        <AlternateLink locale={locale} />
        <SiteProvider>
          <Header locale={locale} />
          <main>{children}</main>
          <Footer locale={locale} />
          <BookingDialog locale={locale} />
        </SiteProvider>
        <RevealOnScroll />
        <SnapScroll />
      </body>
    </html>
  );
}
