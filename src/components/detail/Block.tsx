import type { ReactNode } from "react";

type Props = {
  id?: string;
  kick?: ReactNode;
  title: ReactNode;
  titleId: string;
  children: ReactNode;
};

/** Standard section of the detail pages (Academy, SurfRevive, Original Stays). */
export function Block({ id, kick, title, titleId, children }: Props) {
  return (
    <section className="mo" id={id} aria-labelledby={titleId}>
      {kick && <p className="k2 rv">{kick}</p>}
      <h2 className="rv" id={titleId}>
        {title}
      </h2>
      {children}
    </section>
  );
}
