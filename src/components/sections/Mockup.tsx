import type { ReactNode } from "react";

type Props = { src: string; alt: string; label: string; children: ReactNode };

export function Mockup({ src, alt, label, children }: Props) {
  return (
    <figure className="mock rv">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" />
      <figcaption>
        <span className="chip">{label}</span> {children}
      </figcaption>
    </figure>
  );
}
