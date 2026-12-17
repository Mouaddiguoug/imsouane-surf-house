"use client";

import { useEffect, useState, type ReactNode } from "react";
import { SmartLink } from "@/components/ui/SmartLink";
import { useSite } from "./SiteProvider";

type Props = {
  /** Without a link, the bar opens the booking dialog. */
  href?: string;
  note?: string;
  children: ReactNode;
};

/** Fixed bar on phones: appears once the hero is passed, hides when the closing section arrives. */
export function MobileBookBar({ href, note, children }: Props) {
  const { openBooking } = useSite();
  const [pastHero, setPastHero] = useState(false);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("[data-mb-start]") ?? document.getElementById("hero");
    const end = document.getElementById("end") ?? document.getElementById("book");
    if (!hero || !end) return;
    const heroObserver = new IntersectionObserver(([entry]) =>
      setPastHero(!entry.isIntersecting && entry.boundingClientRect.top < 0),
    );
    const endObserver = new IntersectionObserver(([entry]) =>
      setAtEnd(entry.isIntersecting || entry.boundingClientRect.top < 0),
    );
    heroObserver.observe(hero);
    endObserver.observe(end);
    return () => {
      heroObserver.disconnect();
      endObserver.disconnect();
    };
  }, []);

  const visible = pastHero && !atEnd;
  const shared = {
    className: visible ? "mbook show" : "mbook",
    id: "mbook",
    tabIndex: visible ? 0 : -1,
    "aria-hidden": !visible,
  };

  if (href) {
    return (
      <SmartLink href={href} {...shared}>
        {children}
        {note && <small>{note}</small>}
      </SmartLink>
    );
  }
  return (
    <button type="button" onClick={openBooking} {...shared}>
      {children}
    </button>
  );
}
