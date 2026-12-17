import localFont from "next/font/local";

// adjustFontFallback is off: arrows (→) are not in the latin subsets and must
// keep falling back to the next family in the CSS stack.
export const cormorant = localFont({
  variable: "--font-cormorant",
  display: "swap",
  adjustFontFallback: false,
  src: [
    { path: "../fonts/cormorant-garamond-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/cormorant-garamond-latin-500-italic.woff2", weight: "500", style: "italic" },
  ],
});

export const inter = localFont({
  variable: "--font-inter",
  display: "swap",
  adjustFontFallback: false,
  src: [
    { path: "../fonts/inter-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/inter-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
});
