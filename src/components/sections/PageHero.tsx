import type { CSSProperties, ReactNode } from "react";
import { Picture, type PictureProps } from "@/components/ui/Photo";
import { cx } from "@/lib/cx";

export type HeroImage = PictureProps & {
  /** Width divided by height, so the frame matches the photo. */
  ratio: number;
  mobileRatio: number;
};

function HeroFrame({ ratio, mobileRatio, ...picture }: HeroImage) {
  return (
    <div className="fr0" style={{ "--ar": ratio, "--arm": mobileRatio } as CSSProperties}>
      <Picture {...picture} />
    </div>
  );
}

type PageHeroProps = {
  image: HeroImage;
  eyebrow: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  facts?: ReactNode;
  price?: ReactNode;
  option?: ReactNode;
  low?: boolean;
  /** Buttons. */
  children: ReactNode;
};

export function PageHero({
  image,
  eyebrow,
  title,
  lead,
  facts,
  price,
  option,
  low,
  children,
}: PageHeroProps) {
  return (
    <section
      className={cx("ihero ps", low && "low")}
      id="hero"
      style={{ paddingTop: 0 }}
      aria-labelledby="h-hero"
    >
      <HeroFrame {...image} priority />
      <div className="pst">
        <p className="k">{eyebrow}</p>
        <h1 id="h-hero">{title}</h1>
        {lead && <p className="s">{lead}</p>}
        {facts && <p className="reps">{facts}</p>}
        {price && <p className="pri">{price}</p>}
        {option && <p className="opt2">{option}</p>}
        <p className="hc">{children}</p>
      </div>
    </section>
  );
}

type ClosingHeroProps = {
  image: HeroImage;
  eyebrow: ReactNode;
  title: ReactNode;
  lead: ReactNode;
  children: ReactNode;
};

/** Closing section with a full-width photo. */
export function ClosingHero({ image, eyebrow, title, lead, children }: ClosingHeroProps) {
  return (
    <section className="book ps" id="end" aria-labelledby="h-end">
      <HeroFrame {...image} />
      <div className="pst">
        <p className="kick">{eyebrow}</p>
        <h2 id="h-end">{title}</h2>
        <p className="s">{lead}</p>
        <div className="acts">{children}</div>
      </div>
    </section>
  );
}

type ClosingNoteProps = {
  kick?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  children: ReactNode;
};

/** Closing section without a photo. */
export function ClosingNote({ kick, title, lead, children }: ClosingNoteProps) {
  return (
    <section className="tend" id="end" aria-labelledby="h-end">
      {kick && <p className="kick rv">{kick}</p>}
      <h2 className="h2 rv" id="h-end">
        {title}
      </h2>
      {lead && <p className="lead rv">{lead}</p>}
      <div className="acts rv" style={{ justifyContent: "center" }}>
        {children}
      </div>
    </section>
  );
}
