import type { Metadata } from "next";
import type { ReactNode } from "react";
import { RootShell } from "@/components/layout/RootShell";
import "@/app/globals.css";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
