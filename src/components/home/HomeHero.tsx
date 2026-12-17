import type { ReactNode } from "react";
import { Picture, type PictureProps } from "@/components/ui/Photo";

type Props = { image: PictureProps; title: ReactNode; tagline: ReactNode; children: ReactNode };

export function HomeHero({ image, title, tagline, children }: Props) {
  return (
    <section className="hz" id="hero" aria-labelledby="h-hero">
      <div className="hz-ph halo">
        <Picture {...image} priority />
        <div className="hz-o">
          <h1 id="h-hero">{title}</h1>
        </div>
      </div>
      <div className="hz-t">
        <p className="s">{tagline}</p>
        <p className="hc">{children}</p>
      </div>
    </section>
  );
}
