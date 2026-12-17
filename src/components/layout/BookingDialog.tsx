"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { trapTab } from "@/lib/focus";
import type { Locale } from "@/lib/i18n";
import { useSite } from "./SiteProvider";

export function BookingDialog({ locale }: { locale: Locale }) {
  const { booking, close } = site[locale];
  const { bookingOpen, closeBooking } = useSite();
  const firstOption = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!bookingOpen) return;
    const focus = window.setTimeout(() => firstOption.current?.focus(), 60);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeBooking();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focus);
      window.removeEventListener("keydown", onKey);
    };
  }, [bookingOpen, closeBooking]);

  return (
    <div
      className={bookingOpen ? "ch open" : "ch"}
      id="chooser"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ch-h"
      aria-hidden={!bookingOpen}
      onKeyDown={trapTab}
    >
      <div className="bg" onClick={closeBooking} />
      <div className="pn">
        <h2 id="ch-h">{booking.title}</h2>
        <button className="x" type="button" aria-label={close} onClick={closeBooking}>
          ×
        </button>
        <div className="opts">
          {booking.options.map((option, i) => (
            <a
              ref={i === 0 ? firstOption : undefined}
              className="opt"
              href={option.href}
              rel="noopener"
              key={option.name}
            >
              <h3>{option.name}</h3>
              <p>{option.text}</p>
              <span>{option.action}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
