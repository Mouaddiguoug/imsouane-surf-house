"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { createSnapScroll } from "@/lib/snap-scroll";

/** One section per screen, on phones and computers. Rebuilt for each page. */
export function SnapScroll() {
  const pathname = usePathname();
  useEffect(() => createSnapScroll(), [pathname]);
  return null;
}
