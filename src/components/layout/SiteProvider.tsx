"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

type Site = {
  menuOpen: boolean;
  bookingOpen: boolean;
  openMenu: () => void;
  closeMenu: () => void;
  openBooking: () => void;
  closeBooking: () => void;
};

const SiteContext = createContext<Site | null>(null);

export function useSite() {
  const site = useContext(SiteContext);
  if (!site) throw new Error("useSite must be used inside <SiteProvider>");
  return site;
}

/** Shared state for the two overlays: the mobile menu and the booking dialog. */
export function SiteProvider({ children }: { children: ReactNode }) {
  const [overlay, setOverlay] = useState<"menu" | "booking" | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const openMenu = useCallback(() => setOverlay("menu"), []);
  const closeMenu = useCallback(
    () => setOverlay((current) => (current === "menu" ? null : current)),
    [],
  );
  const openBooking = useCallback(() => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    setOverlay("booking");
  }, []);
  const closeBooking = useCallback(() => {
    setOverlay(null);
    returnFocus.current?.focus();
  }, []);

  useEffect(() => {
    document.body.style.overflow = overlay ? "hidden" : "";
  }, [overlay]);

  const site = useMemo(
    () => ({
      menuOpen: overlay === "menu",
      bookingOpen: overlay === "booking",
      openMenu,
      closeMenu,
      openBooking,
      closeBooking,
    }),
    [overlay, openMenu, closeMenu, openBooking, closeBooking],
  );

  return <SiteContext.Provider value={site}>{children}</SiteContext.Provider>;
}
