import type { ReactNode } from "react";

const layouts = { grid: "quotes", pair: "oq", reviews: "hb-trust" } as const;

export function QuoteGrid({
  layout,
  children,
}: {
  layout: keyof typeof layouts;
  children: ReactNode;
}) {
  return (
    <div className={layouts[layout]} style={layout === "reviews" ? { marginTop: 28 } : undefined}>
      {children}
    </div>
  );
}

type QuoteProps = { by: string; className?: string; children: ReactNode };

export function Quote({ by, className = "rv", children }: QuoteProps) {
  return (
    <figure className={className}>
      <blockquote>{children}</blockquote>
      <figcaption>{by}</figcaption>
    </figure>
  );
}
