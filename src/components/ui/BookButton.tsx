"use client";

import type { ReactNode } from "react";
import { useSite } from "@/components/layout/SiteProvider";
import { Arrow } from "./links";

type Props = { variant?: "solid" | "text"; arrow?: boolean; children: ReactNode };

/** Opens the "How would you like to stay?" dialog. */
export function BookButton({ variant = "solid", arrow, children }: Props) {
  const { openBooking } = useSite();
  return (
    <a
      className={variant === "solid" ? "btn solid" : "lnk"}
      href="#"
      onClick={(event) => {
        event.preventDefault();
        openBooking();
      }}
    >
      {children}
      {arrow && (
        <>
          {" "}
          <Arrow />
        </>
      )}
    </a>
  );
}
